#!/usr/bin/env python3
"""Scenario tests for the health alerts: custom_templates/echo_health.jinja and the templates of
packages/echo_health.yaml, with stubbed Home Assistant functions.  Run:  python3 test/health.py
"""
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

import jinja2
import yaml

HA = Path(__file__).resolve().parent.parent / "homeassistant"
T0 = datetime(2026, 12, 28, 12, 0, tzinfo=timezone(timedelta(hours=-8)))
clock = [T0]
# device id -> name, manufacturer, connectivity state, wear, health
DEV = {}


def dev(d, name, up=True, wear=None, health="Normal", maker="kiosk_satellite"):
    DEV[d] = dict(name=name, up=up, wear=wear, health=health, maker=maker)


def states(e):
    d, what = e.split(".")[1].split("__")
    v = DEV[d]
    if not v["up"]:
        return "unavailable"
    return {"connectivity": "on", "storage_wear": str(v["wear"]), "storage_health": v["health"]}[re.sub(r"_\d+$", "", what)]


def _f(v, default=0.0):
    try:
        return float(v)
    except (TypeError, ValueError):
        return default


env = jinja2.Environment(loader=jinja2.FileSystemLoader(str(HA / "custom_templates")))
env.filters.update(to_json=json.dumps, from_json=json.loads, float=_f, int=lambda v, d=0: int(_f(v, d)),
                   timestamp_custom=lambda v, f: datetime.fromtimestamp(v, T0.tzinfo).strftime(f))
env.tests.update(match=lambda v, p: re.match(p, str(v)) is not None, search=lambda v, p: re.search(p, str(v)) is not None)
env.globals.update(
    now=lambda: clock[0], states=states, has_value=lambda e: states(e) not in ("unavailable", "unknown"),
    integration_entities=lambda i: [f"binary_sensor.{d}__connectivity_2" for d in DEV] + ["binary_sensor.x__other"],
    device_id=lambda e: e.split(".")[1].split("__")[0],
    device_attr=lambda d, a: {"manufacturer": DEV[d]["maker"], "name": DEV[d]["name"]}.get(a),
    device_entities=lambda d: [f"sensor.{d}__storage_wear", f"sensor.{d}__storage_health"] if DEV[d]["wear"] is not None else [])

pkg = yaml.safe_load((HA / "packages" / "echo_health.yaml").read_text())
sensor = pkg["template"][0]["sensor"][0]


class This:
    attributes = {}


def native(s):
    try:
        return yaml.safe_load(s) if s.strip()[:1] != "{" else eval(s, {})
    except Exception:
        return s


def tick(minutes=5):
    clock[0] += timedelta(minutes=minutes)
    new = {k: native(env.from_string(v).render(this=This).strip()) for k, v in sensor["attributes"].items()}
    state = env.from_string(sensor["state"]).render(this=This).strip()
    This.attributes = new
    return int(state), new


failures = []


def check(what, got, want):
    ok = got == want
    print(("ok  " if ok else "FAIL"), what, "" if ok else f": {got!r}, expected {want!r}")
    if not ok:
        failures.append(what)


dev("kit", "Kitchen Show", wear=60)
dev("dot", "Office Dot")
dev("old", "Old Show", up=False)
dev("plug", "Some plug", up=False, maker="espressif")
n, a = tick()
check("all fine", (n, a["offline"], a["storage"]), (0, {}, {}))
check("never-online and other devices aren't listed", sorted(a["kiosks"]), ["dot", "kit"])

DEV["dot"]["up"] = False
seen = int(clock[0].timestamp())
tick(); n, a = tick()
check("offline for 10 minutes: nothing yet", (n, a["offline"]), (0, {}))
DEV["dot"]["up"] = True
tick()
DEV["dot"]["up"] = False
seen = int(clock[0].timestamp())
tick(); tick(); n, a = tick()
at = int(clock[0].timestamp())
check("offline after three checks in a row", (n, a["offline"]), (1, {"dot": {"name": "Office Dot", "at": at, "seen": seen}}))
n, a = tick()
check("declared once, same time", a["offline"]["dot"]["at"], at)
DEV["dot"]["up"] = True
n, a = tick()
check("back online", (n, a["offline"]), (0, {}))

DEV["kit"]["wear"] = 80
n, a = tick()
at = int(clock[0].timestamp())
check("storage at 80%", (n, a["storage"]), (1, {"kit": {"name": "Kitchen Show", "at": at, "level": 1, "wear": 80}}))
DEV["kit"]["up"] = False
n, a = tick()
check("storage kept while offline", a["storage"]["kit"]["at"], at)
DEV["kit"].update(up=True, health="Warning")
n, a = tick()
check("a worse level is a new alert", (a["storage"]["kit"]["level"], a["storage"]["kit"]["at"]), (2, int(clock[0].timestamp())))

DEV["dot"]["up"] = False
tick(); tick(); tick()
n, a = tick(15 * 24 * 60)
check("forgotten after two weeks", "dot" in a["kiosks"], False)
DEV["kit"]["up"] = False
This.attributes = {}
n, a = tick()
check("first run with everything offline", (n, a["kiosks"]), (0, {}))

# The automation's own templates.
auto = pkg["automation"][0]
v = auto["actions"][0]["variables"]


def r(t, **kw):
    return env.from_string(t).render(**kw).strip()


gone = auto["actions"][1]["repeat"]["for_each"]
check("which alerts to take away", r(gone, was_offline={"a": 1, "b": 1}, offline={"b": 1}), "['a']")
for h, q in ((3, "True"), (8, "False"), (21, "False"), (22, "True")):
    clock[0] = T0.replace(hour=h)
    check(f"quiet at {h}:00", r(v["quiet"]), q)
clock[0] = T0.replace(hour=8)
tr = type("T", (), {"id": "morning"})
night = T0.replace(hour=22) - timedelta(days=1)
check("8 AM reaches back to 10 PM", float(r(v["since"], trigger=tr)) <= night.timestamp(), True)
check("but not to what was already shown", float(r(v["since"], trigger=tr)) <= (night - timedelta(minutes=5)).timestamp(), False)
item = auto["actions"][3]["repeat"]["sequence"][0]["then"][0]["data"]
rep = type("R", (), {"item": "dot"})
off = {"dot": {"name": "Office Dot", "at": 0, "seen": T0.replace(hour=1, minute=24).timestamp()}}
check("message", r(item["message"], offline=off, repeat=rep), "Home Assistant last heard from it at\n1:24 AM.\nCheck its power and Wi-Fi." if "\n" in item["message"] else "Home Assistant last heard from it at 1:24 AM. Check its power and Wi-Fi.")

sys.exit(1 if failures else 0)
