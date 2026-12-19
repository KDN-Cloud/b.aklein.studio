// Both players embed this static page. Only the tab where Play was pressed
// owns audio. The other tabs can ask that player to pause or change volume.
(() => {
  if (parent === window || parent !== top || !("BroadcastChannel" in window)) return;
  const allowed = new Set(["https://aklein.studio", "https://www.aklein.studio", "https://b.aklein.studio"]);
  const validLevel = level => Number.isFinite(level) && level >= 0 && level <= 1;
  let origin, channel, local, peer, expiry;

  function send(data) {
    parent.postMessage(data, origin);
  }

  function forget() {
    clearTimeout(expiry);
    if (peer) send({ type: "remote", active: false });
    peer = null;
  }

  function probe() {
    if (!channel || document.hidden || local) return;
    channel.postMessage({ type: "query" });
    clearTimeout(expiry);
    if (peer) expiry = setTimeout(forget, 5000);
  }

  function release() {
    if (local) channel.postMessage({ type: "released", id: local.id });
    local = null;
  }

  function receive({ data }) {
    if (!data) return;
    if (data.type === "query") {
      if (local) channel.postMessage(local);
    } else if (data.type === "released") {
      if (peer && data.id === peer.id) forget();
    } else if (data.type === "owner") {
      if (typeof data.id !== "string" || data.id.length > 64 ||
          typeof data.playing !== "boolean" || !validLevel(data.volume)) return;
      // Resolve simultaneous starts in the same order in every tab.
      if (local && local.id > data.id) return;
      if (peer && peer.id > data.id) return;
      clearTimeout(expiry);
      if (local) {
        release();
        send({ type: "pause" });
      }
      peer = data;
      send({ type: "remote", active: true, playing: data.playing, volume: data.volume });
    } else if (local && data.id === local.id) {
      if (data.type === "pause") send({ type: "pause" });
      if (data.type === "volume" && validLevel(data.volume)) send({ type: "volume", volume: data.volume });
    }
  }

  window.addEventListener("message", event => {
    if (event.source !== parent || !allowed.has(event.origin)) return;
    const data = event.data;
    if (!data || (origin && origin !== event.origin)) return;
    if (data.type === "state") {
      if (typeof data.active !== "boolean" || typeof data.playing !== "boolean" ||
          !validLevel(data.volume)) return;
      if (!channel) {
        origin = event.origin;
        try { channel = new BroadcastChannel("lounge24-live-v1"); }
        catch { return; }
        channel.onmessage = receive;
        probe();
      }
      if (!data.active) return release();
      forget();
      const id = local?.id || Date.now() + "-" + crypto.randomUUID();
      local = { type: "owner", id, volume: data.volume, playing: data.playing };
      channel.postMessage(local);
    } else if (peer) {
      if (data.type === "pause") {
        channel.postMessage({ type: "pause", id: peer.id });
        clearTimeout(expiry);
        expiry = setTimeout(forget, 2500);
      }
      if (data.type === "volume" && validLevel(data.volume)) {
        channel.postMessage({ type: "volume", id: peer.id, volume: data.volume });
      }
    }
  });

  // Recover from a discarded or abruptly closed owner without network polling.
  const timer = setInterval(() => { if (peer) probe(); }, 15000);
  document.addEventListener("visibilitychange", probe);
  window.addEventListener("pagehide", event => {
    release();
    forget();
    if (!event.persisted) {
      clearInterval(timer);
      channel?.close();
    }
  });
  window.addEventListener("pageshow", probe);
})();
