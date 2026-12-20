// Audio Log joins directly. Studio uses the same script in the radio-link
// frame so both tabs meet on the blog origin. No audio crosses this channel.
(() => {
  if (parent !== top || !("BroadcastChannel" in window)) return;
  const embedded = parent !== window;
  if (embedded && location.pathname !== "/radio-link.html") return;
  const preview = "https://aklein-studio-v4-dev.rootfiltered.workers.dev";
  const allowed = new Set(["https://aklein.studio", "https://www.aklein.studio", "https://b.aklein.studio", preview]);
  const validLevel = level => Number.isFinite(level) && level >= 0 && level <= 1;
  let origin, channel, local, peer, expiry;
  let offer, returnTicket;
  const validTicket = ticket => typeof ticket === "string" && /^[a-f0-9-]{36}$/.test(ticket);
  let unlock, standby, locks, leaving = false, interacted = false;
  try { locks = window.navigator?.locks; } catch { /* Linked controls still work. */ }

  // Only live observers queue for this session's lock. A fresh page never
  // starts playback from storage. The marker distinguishes exit from Pause
  // even if the browser discards a tab without delivering pagehide.
  // Keep preview tabs separate, even in browsers without storage partitioning.
  const scope = () => origin === preview ? "lounge24-preview-" : "lounge24-live-";
  const marker = () => scope() + "session";
  const lockName = id => scope() + id;

  function disarm(id) {
    try {
      if (localStorage.getItem(marker()) !== id) return false;
      localStorage.removeItem(marker());
      return true;
    } catch {
      return false;
    }
  }

  function arm(id) {
    if (!locks) return;
    locks.request(lockName(id), () => {
      if (local?.id !== id || leaving) return;
      return new Promise(resolve => {
        unlock = resolve;
        announce();
      });
    }).catch(() => {}); // Restricted storage leaves manual controls available.
  }

  function announce() {
    local.armed = false;
    if (unlock && local.playing) {
      try {
        localStorage.setItem(marker(), local.id);
        local.armed = true;
      } catch {
        // Keep linked controls when storage is disabled.
      }
    } else if (!local.playing) {
      disarm(local.id);
    }
    channel.postMessage(local);
  }

  function cancelStandby() {
    standby?.abort();
    standby = null;
  }

  function follow(id, yielded = false) {
    if (standby || !locks) return;
    const ticket = new AbortController();
    standby = ticket;
    locks.request(lockName(id), { signal: ticket.signal }, () => {
      if (ticket !== standby || leaving || local || peer?.id !== id) return;
      // Yield one place in the queue to tabs more likely to be allowed
      // to play sound. A blocked player can wait for a real gesture.
      if (!yielded && !interacted && !window.navigator?.userActivation?.hasBeenActive) {
        standby = null;
        follow(id, true);
        return;
      }
      // The first remaining observer consumes the marker while holding
      // the lock. Other waiting tabs cannot also open a stream.
      if (!disarm(id)) return forget();
      const volume = peer.volume;
      clearTimeout(expiry);
      standby = null;
      peer = null;
      channel.postMessage({ type: "released", id });
      send({ type: "resume", volume });
    }).catch(() => {
      if (standby === ticket) standby = null;
    });
  }

  function send(data) {
    if (embedded) parent.postMessage(data, origin);
    else document.dispatchEvent(new CustomEvent("lounge24:state", { detail: data }));
  }

  function forget() {
    cancelStandby();
    clearTimeout(expiry);
    if (peer) send({ type: "remote", active: false });
    peer = null;
  }

  function probe() {
    if (!channel || leaving || local || (document.hidden && peer)) return;
    channel.postMessage({ type: "query" });
    clearTimeout(expiry);
    if (peer) expiry = setTimeout(forget, 5000);
  }

  function release() {
    if (!local) return;
    const resume = leaving && local.armed;
    if (!resume) {
      disarm(local.id);
      channel.postMessage({ type: "released", id: local.id });
    }
    local = null;
    // On Pause, let observers cancel their queued lock before they could
    // mistake its release for a closed tab with a stale storage marker.
    // An actual close still passes the lock on immediately.
    if (resume) unlock?.();
    else if (unlock) setTimeout(unlock, 100);
    unlock = null;
  }

  function receive({ data }) {
    if (!data || leaving) return;
    if (data.type === "claim" && offer && data.ticket === offer.ticket) {
      const current = local || peer;
      if (current?.playing && current.id === offer.id && Date.now() < offer.until) {
        channel.postMessage({ type: "transfer", ticket: offer.ticket, id: current.id });
      }
      offer = null;
    } else if (data.type === "transfer" && peer?.playing && peer.id === data.id && validTicket(data.ticket)) {
      send(data);
    } else if (data.type === "return-request" && returnTicket && data.ticket === returnTicket &&
        peer?.playing && peer.id === data.id && validTicket(data.request)) {
      // Ignore delayed deliveries from frozen tabs before the pop-out's
      // four-second acknowledgement window expires.
      const age = Date.now() - data.sent;
      if (!Number.isFinite(data.sent) || age < 0 || age > 3000) return;
      // Only the tab that opened this pop-out may warm up a new stream.
      channel.postMessage({ type: "return-starting", request: data.request, id: peer.id });
      send({ type: "return-request", request: data.request, id: peer.id, until: data.sent + 12000 });
    } else if ((data.type === "return-starting" || data.type === "return-failed") &&
        local?.playing && data.id === local.id && validTicket(data.request)) {
      send(data);
    } else if (data.type === "cancel-resume") {
      send({ type: "cancel-resume" });
    } else if (data.type === "query") {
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
        send({ type: "pause", returned: data.playing ? data.returned : undefined });
      }
      if (peer?.id !== data.id || !data.playing || data.armed !== true) cancelStandby();
      peer = data;
      if (data.playing && data.armed === true) follow(data.id);
      send({ type: "remote", active: true, id: data.id, playing: data.playing, volume: data.volume });
    } else if (local && data.id === local.id) {
      if (data.type === "pause") send({ type: "pause" });
      if (data.type === "volume" && validLevel(data.volume)) send({ type: "volume", volume: data.volume });
    }
  }

  function control(data) {
    if (!data || leaving) return;
    // A normal visit to /player must never displace a listener. Only the
    // window opened by this click can claim the current session, once.
    if (data.type === "offer" && validTicket(data.ticket)) {
      returnTicket = data.ticket;
      const current = local || peer;
      offer = current?.playing ? { ticket: data.ticket, id: current.id, until: Date.now() + 15000 } : null;
      return;
    }
    if (data.type === "return-request" && embedded && local?.playing &&
        validTicket(data.ticket) && validTicket(data.request)) {
      channel.postMessage({ type: "return-request", ticket: data.ticket, request: data.request,
        id: local.id, sent: Date.now() });
      return;
    }
    if (data.type === "return-failed" && peer && validTicket(data.request)) {
      channel.postMessage({ type: "return-failed", request: data.request, id: peer.id });
      return;
    }
    if (data.type === "claim" && embedded && peer?.playing && validTicket(data.ticket)) {
      channel.postMessage({ type: "claim", ticket: data.ticket });
      return;
    }
    if (data.type === "cancel-resume") {
      channel?.postMessage({ type: "cancel-resume" });
      return;
    }
    if (data.type === "interacted") interacted = true;
    if (data.type === "state") {
      if (typeof data.active !== "boolean" || typeof data.playing !== "boolean" ||
          !validLevel(data.volume)) return;
      if (!channel) {
        try { channel = new BroadcastChannel(scope() + "v1"); }
        catch { return; }
        channel.onmessage = receive;
        probe();
      }
      if (!data.active) return release();
      forget();
      const starting = !local;
      const id = local?.id || Date.now() + "-" + crypto.randomUUID();
      local = { type: "owner", id, volume: data.volume, playing: data.playing };
      // Acknowledge the exact return in the same message that transfers
      // ownership. A different player starting must never close the pop-out.
      if (starting && data.playing && validTicket(data.returned)) local.returned = data.returned;
      announce();
      delete local.returned;
      if (starting) arm(id);
    } else if (peer) {
      if (data.type === "pause") {
        cancelStandby();
        disarm(peer.id);
        channel.postMessage({ type: "pause", id: peer.id });
        clearTimeout(expiry);
        expiry = setTimeout(forget, 2500);
      }
      if (data.type === "volume" && validLevel(data.volume)) {
        channel.postMessage({ type: "volume", id: peer.id, volume: data.volume });
      }
    }
  }

  if (embedded) {
    window.addEventListener("message", event => {
      if (event.source !== parent || !allowed.has(event.origin)) return;
      if (origin && origin !== event.origin) return;
      origin = event.origin;
      control(event.data);
    });
  } else {
    document.addEventListener("lounge24:control", event => control(event.detail));
  }

  // Recover from a discarded or abruptly closed owner without network polling.
  const timer = setInterval(() => { if (peer) probe(); }, 15000);
  document.addEventListener("visibilitychange", probe);
  window.addEventListener("pagehide", event => {
    leaving = true;
    offer = null;
    release();
    forget();
    if (!event.persisted) {
      clearInterval(timer);
      channel?.close();
    }
  });
  window.addEventListener("pageshow", () => { leaving = false; probe(); });
})();
