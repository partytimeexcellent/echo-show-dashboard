// Shared by the media card and the custom page transport. Leave bedside alarms and sleep sounds alone.
function bedroomLock(states, required, options = {}) {
  const key = options.entity || "input_boolean.bedroom_audio_lock";
  const names = new Set(options.players || [
    "media_player.bedroom_sonos",
    "media_player.bedroom_sonos_ma",
    "media_player.bedroom_echo_show_5",
    "media_player.bedroom_echo_show_5_2",
    "media_player.kitchen_living_room_bedroom",
  ]);
  let seen = required;
  const locked = () => {
    const value = states()[key];
    if (value) seen = true;
    return value ? value.state !== "off" : seen;
  };
  const list = (value) =>
    Array.isArray(value) ? value : typeof value === "string" ? value.split(/,\s*/) : [];
  function protectedId(id) {
    if (typeof id !== "string" || !id) return false;
    if (names.has(id) || (!options.players && /^media_player\.bedroom_echo_show_5(_\d+)?$/.test(id))) return true;
    const ids = [id, id.endsWith("_ma") ? id.slice(0, -3) : id + "_ma"];
    return ids.some((k) => names.has(k) || list(states()[k]?.attributes?.group_members).some((member) => names.has(member)));
  }
  const blocked = (r) => !!r && locked() && (protectedId(r.entity) || protectedId(r.ma));
  function deny(msg) {
    if (msg?.type !== "call_service" || !locked()) return false;
    const data = msg.service_data || {},
      target = msg.target || {};
    if (msg.domain === "script" && msg.service === (options.controller || "office_bridge_control"))
      return !["end", "remove", "silent"].includes(data.command);
    if (
      !["music_assistant", "media_player", "sonos", "tts", "notify", "script", "homeassistant"].includes(
        msg.domain,
      )
    )
      return false;
    if (["get_library", "get_queue", "search"].includes(msg.service)) return false;
    if (msg.domain === "notify" && msg.service.includes("bedroom_echo_show")) return true;
    return [
      target.entity_id,
      data.entity_id,
      data.group_members,
      data.source_player,
      data.media_player_entity_id,
      data.target,
    ].some((value) => list(value).some((id) => typeof id === "string" && protectedId(id)));
  }
  return { key, deny, locked, blocked };
}
