---
layout: null
---
{% capture radio_window %}{% include radio-window.html %}{% endcapture -%}
(() => {
  const bar = document.querySelector(".radio");
  const audio = bar.querySelector("audio");
  const meter = window.lounge24Meter?.(audio, "blog");
  const play = bar.querySelector(".radio-play");
  const size = bar.querySelector(".radio-size");
  const volume = bar.querySelector("input");
  const track = bar.querySelector(".radio-track");
  const badge = bar.querySelector(".radio-status");
  const feedback = bar.querySelector(".radio-feedback");
  const station = "https://radio.aklein.studio";
  let remote = null;
  let returning = null;
  const resumePrompt = bar.querySelector(".radio-resume");
  const dismissResume = resumePrompt?.querySelector("button");

  const compactHint = window.matchMedia?.("(pointer: coarse), (max-width: 760px)");
  function updateResumeHint() {
    const hint = compactHint?.matches ? "Tap anywhere to resume" : "Click anywhere, press Space or use an arrow key to resume";
    resumePrompt.querySelector("span").textContent = resumePrompt.hidden ? "" : hint;
  }

  function setResumePending(waiting) {
    if (!resumePrompt || resumePrompt.hidden === !waiting) return;
    resumePrompt.hidden = !waiting;
    if (waiting) {
      window.addEventListener("click", resumeOnClick, true);
      window.addEventListener("keydown", handleResumeKey);
      compactHint?.addEventListener?.("change", updateResumeHint);
    } else {
      window.removeEventListener("click", resumeOnClick, true);
      window.removeEventListener("keydown", handleResumeKey);
      compactHint?.removeEventListener?.("change", updateResumeHint);
    }
    bar.classList.toggle("awaits-tap", waiting);
    updateResumeHint();
  }

  function sendControl(type, values = {}) {
    document.dispatchEvent(new CustomEvent("lounge24:control", { detail: { type, ...values } }));
  }

  document.addEventListener("lounge24:state", event => {
    const data = event.detail;
    if (!data) return;
    const validLevel = Number.isFinite(data.volume) && data.volume >= 0 && data.volume <= 1;
    if (data.type === "remote") {
      if (data.active === false) reflect(null);
      else if (data.active === true && typeof data.playing === "boolean" && validLevel) reflect(data);
    } else if (data.type === "return-request" && remote?.playing && remote.id === data.id) {
      takeBack(data);
    } else if (data.type === "resume" && remote?.playing && !intent && validLevel) {
      reflect(null);
      updateVolume(data.volume);
      start(true);
    } else if (data.type === "cancel-resume") {
      setResumePending(false);
    } else if (data.type === "pause") {
      pauseLocal();
    } else if (data.type === "volume" && validLevel) {
      updateVolume(data.volume);
      publish();
    }
  });

  const stationLabel = bar.querySelector(".radio-station-name");
  let intent = false;
  let attempt = 0;
  let confirmed = 0;
  let status = "";
  let timeout;

  function showStatus() {
    const fresh = Date.now() - confirmed < 90000;
    const text = bar.classList.contains("is-playing") ? "Live" : fresh ? status : "";
    if (badge.textContent !== text) badge.textContent = text;
    bar.classList.toggle("is-live", text === "Live");
    if (!fresh) track.textContent = track.title = "Tone Studio";
  }

  // Use the same AzuraCast subscription as the public player. A reconnect
  // can replay several publications. Only render the latest snapshot.
  function watchStation(render, unavailable) {
    const channel = "station:lounge24_radio";
    const api = "https://radio.aklein.studio/api/";
    const params = new URLSearchParams({
      cf_connect: JSON.stringify({ subs: { [channel]: { recover: true } } })
    });
    let source, request, poll, watchdog;
    let lastStart = 0;

    function accept(data) {
      if (typeof data?.is_online !== "boolean") return false;
      if (data.station?.shortcode && data.station.shortcode !== "lounge24_radio") return false;
      const start = Number(data.now_playing?.played_at) || 0;
      if (data.is_online && (!data.now_playing?.song || (lastStart && start < lastStart))) return false;
      lastStart = data.is_online ? start : 0;
      render(data);
      return true;
    }

    async function fallback() {
      if (document.hidden || request) return;
      clearTimeout(poll);
      const current = new AbortController();
      request = current;
      const limit = setTimeout(() => current.abort(), 5000);
      try {
        const response = await fetch(api + "nowplaying/lounge24_radio", {
          signal: current.signal, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer"
        });
        if (!response.ok) throw new Error("Station unavailable");
        const snapshot = await response.json();
        if (request === current && !accept(snapshot)) unavailable();
      } catch {
        if (request === current) unavailable();
      } finally {
        clearTimeout(limit);
        if (request === current) {
          request = null;
          poll = setTimeout(fallback, 5000);
        }
      }
    }

    function cancelFallback() {
      clearTimeout(poll);
      request?.abort();
      request = null;
    }

    function stop() {
      clearTimeout(watchdog);
      cancelFallback();
      source?.close();
      source = null;
    }

    function start() {
      stop();
      if (document.hidden) return;
      try {
        source = new EventSource(api + "live/nowplaying/sse?" + params);
      } catch {
        fallback();
        return;
      }
      // EventSource retries dropped connections itself. Reopen silent ones.
      const stream = source;
      watchdog = setTimeout(start, 45000);
      poll = setTimeout(fallback, 1500);
      stream.onerror = () => {
        if (source === stream) fallback();
      };
      stream.onmessage = event => {
        if (source !== stream) return;
        let packet;
        try { packet = JSON.parse(event.data); } catch { return; }
        const history = packet?.connect?.subs?.[channel]?.publications;
        const publication = packet?.channel === channel ? packet.pub : history?.[history.length - 1];
        if (!accept(publication?.data?.np)) return;
        cancelFallback();
        clearTimeout(watchdog);
        watchdog = setTimeout(start, 45000);
      };
    }

    document.addEventListener("visibilitychange", start);
    window.addEventListener("pagehide", stop);
    window.addEventListener("pageshow", event => { if (event.persisted) start(); });
    window.addEventListener("online", start);
    start();
  }


  function displayStation(data) {
    const live = data.is_online || data.live?.is_live === true;
    const song = data.now_playing?.song;
    const name = [song?.artist, song?.title].filter(value => typeof value === "string" && value.trim()).join(" — ");
    track.textContent = track.title = live && name ? name : "Tone Studio";
    confirmed = Date.now();
    status = live ? "Live" : "Offline";
    showStatus();
  }

  function metadataUnavailable() {
    if (Date.now() - confirmed >= 15000) track.textContent = track.title = "Tone Studio";
    showStatus();
  }

  function minimize(mini) {
    bar.classList.toggle("is-mini", mini);
    size.setAttribute("aria-expanded", String(!mini));
    size.title = mini ? "Expand player" : "Minimize player";
    size.setAttribute("aria-label", size.title);
  }

  function message(text) {
    feedback.textContent = text;
    bar.classList.toggle("has-message", Boolean(text));
  }

  function publish(returned) {
    sendControl("state", { active: intent, playing: intent && bar.classList.contains("is-playing"), volume: Number(volume.value), returned });
  }

  function updateVolume(level) {
    volume.value = String(level);
    setVolume();
  }

  function pauseLocal() {
    cancelReturn();
    setResumePending(false);
    if (intent) stop();
  }

  function reflect(state) {
    if (intent) return;
    if (!state?.playing || state.id !== remote?.id) cancelReturn();
    remote = state;
    if (state) {
      setResumePending(false);
      updateVolume(state.volume);
      message("");
      play.title = "Pause the radio playing in another tab";
    } else {
      play.removeAttribute("title");
    }
    stationLabel.textContent = state ? "Radio · Other tab" : "Lounge24 Radio";
    bar.classList.toggle("is-playing", Boolean(state?.playing));
    renderControl();
    showStatus();
  }

  function renderControl() {
    const active = Boolean(intent || remote);
    bar.classList.toggle("is-active", active);
    const label = active ? "Pause" : "Play";
    play.querySelector("span").textContent = label;
    play.setAttribute("aria-label", label + " Lounge24 Radio");
  }

  function setIntent(active) {
    intent = active;
    renderControl();
  }

  function stop(error = "") {
    setResumePending(false);
    ++attempt;
    clearTimeout(timeout);
    meter?.stop();
    setIntent(false);
    bar.classList.remove("is-playing");
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    if (error) minimize(false);
    message(error);
    showStatus();
    publish();
  }

  function failed() {
    if (returning) return cancelReturn();
    if (intent) stop("Tap play to retry");
  }

  function buffering() {
    if (!intent) return;
    bar.classList.remove("is-playing");
    message("Connecting…");
    publish();
    clearTimeout(timeout);
    timeout = setTimeout(failed, 20000);
  }

  let channel;
  try {
    if ("BroadcastChannel" in window) channel = new BroadcastChannel("audio-log-radio");
  } catch {
    // Playback still works if cross-tab messaging is restricted.
  }
  channel?.addEventListener("message", event => {
    if (event.data === "playing") pauseLocal();
  });

  function clearReturn() {
    clearTimeout(returning.timeout);
    if (returning.check) audio.removeEventListener("timeupdate", returning.check);
    returning = null;
    setVolume();
  }

  function cancelReturn() {
    if (!returning) return;
    const { request } = returning;
    clearReturn();
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    sendControl("return-failed", { request });
  }

  // Keep the pop-out as owner until this tab can actually play. Publishing
  // our usual connecting state here would interrupt the live broadcast.
  async function takeBack({ request, until }) {
    if (returning || intent || Date.now() >= until) return;
    const pending = { request, timeout: setTimeout(cancelReturn, until - Date.now()) };
    returning = pending;
    setVolume();
    audio.src = station + "/listen/lounge24_radio/radio.mp3?t=" + Date.now();
    try {
      await audio.play();
      if (returning !== pending) return;
      pending.check = () => {
        if (returning !== pending) return;
        if (Date.now() >= until) return cancelReturn();
        if (audio.paused || audio.error || audio.readyState < 3 || audio.currentTime < 0.05) return;
        clearReturn();
        reflect(null);
        setIntent(true);
        onPlaying(request);
      };
      audio.addEventListener("timeupdate", pending.check);
      pending.check();
    } catch {
      if (returning === pending) cancelReturn();
    }
  }

  async function start(resuming = false) {
    cancelReturn();
    setResumePending(false);
    const current = ++attempt;
    setIntent(true);
    buffering();
    audio.src = station + "/listen/lounge24_radio/radio.mp3?t=" + Date.now();
    try {
      await audio.play();
    } catch (error) {
      if (current !== attempt) return;
      if (resuming && error?.name === "NotAllowedError") {
        // A cached page may still have the older player markup.
        stop(resumePrompt ? "" : "Tap Play to resume");
        minimize(false);
        setResumePending(true);
      } else failed();
    }
  }

  // A tap produces one trusted click. Start within that gesture before the
  // router sees the link, without consuming the click or reacting to scroll.
  function resumeOnClick(event) {
    if (!event.isTrusted || event.button !== 0) return;
    // Space on a focused control can also generate a click.
    if (event.detail === 0 && !event.pointerType && usesControlKeys(event.target)) return;
    if (play.contains(event.target) || dismissResume.contains(event.target)) return;
    if (event.target.closest("audio, video")) return setResumePending(false);
    start();
  }

  function usesControlKeys(target) {
    return target.isContentEditable || target.closest(
      'input, textarea, select, button, summary, audio, video, [role="button"], [role="slider"], ' +
      '[role="textbox"], [role="combobox"], [role="listbox"], [role="menu"], [role="tablist"]'
    );
  }

  function handleResumeKey(event) {
    if (event.key === "Escape") return setResumePending(false);
    if (!event.isTrusted || event.defaultPrevented || event.repeat || event.isComposing ||
        event.altKey || event.ctrlKey || event.metaKey || (event.shiftKey && event.key !== " ")) return;
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) return;
    if (usesControlKeys(event.target)) return;

    // Keep the browser's normal scroll, including Shift+Space for a page up.
    start();
  }

  dismissResume?.addEventListener("click", () => {
    setResumePending(false);
    play.focus({ preventScroll: true });
  });

  play.addEventListener("click", () => {
    if (remote) {
      reflect(null);
      return sendControl("pause");
    }
    if (intent) return stop();
    return start();
  });

  function onPlaying(returned) {
    if (!intent || audio.paused) return;
    meter?.playing();
    clearTimeout(timeout);
    message("");
    bar.classList.add("is-playing");
    publish(returned);
    channel?.postMessage("playing");
    showStatus();
  }
  audio.addEventListener("playing", () => onPlaying());
  audio.addEventListener("waiting", buffering);
  audio.addEventListener("error", () => { if (audio.error) failed(); });
  audio.addEventListener("ended", failed);
  audio.addEventListener("pause", () => {
    if (!audio.paused) return;
    if (returning) cancelReturn();
    else if (intent) stop();
  });
  // Some mobile browsers leave volume control to the device.
  function setVolume() {
    try {
      const level = Number(volume.value) * (returning ? 0.08 : 1);
      audio.volume = level;
      if (Math.abs(audio.volume - level) < 0.001) return;
    } catch {
      // A read-only volume property should not disable the player.
    }
    volume.closest("label").hidden = true;
  }
  setVolume();
  volume.addEventListener("input", () => {
    setVolume();
    if (remote) sendControl("volume", { volume: Number(volume.value) });
    else if (intent) publish();
  });
  // A normal OPEN click offers the session. Modified links stay native.
  bar.querySelector(".radio-open")?.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL("/player.html", location.origin);
    if (event.isTrusted && crypto.randomUUID) {
      const ticket = crypto.randomUUID();
      sendControl("offer", { ticket });
      url.hash = "listen=" + ticket;
    }
    const features = "popup=yes,width=460,height=760,resizable=yes,scrollbars=yes";
    const playing = (intent && !audio.paused && bar.classList.contains("is-playing")) || remote?.playing;
    if (!playing || !url.hash || navigator.vendor !== "Apple Computer, Inc.") {
      window.open(url.href, "_blank", features + ",noopener,noreferrer");
      return;
    }

    // A navigation loses Safari's click context. Prepare an empty audio
    // element in the destination window now, while OPEN is being handled.
    // The player still waits for the owning tab to authorize the handoff.
    const popup = window.open("", "_blank", features);
    if (!popup) return;
    try {
      popup.opener = null;
      const page = popup.document;
      page.open();
      popup.history.replaceState(null, "", url.href);
      // Only the fixed, build-time player document goes into the new window.
      // Never interpolate a URL, song title or other runtime input here.
      page.write({{ radio_window | jsonify }});
      const prepared = new popup.Audio();
      prepared.preload = "none";
      prepared.setAttribute("data-radio-handoff", "");
      page.body.append(prepared);
      page.close();
    } catch {
      // If an empty window cannot be initialized, use the standalone player.
      popup.location.replace(url.href);
    }
  });

  size.addEventListener("click", () => minimize(!bar.classList.contains("is-mini")));

  window.addEventListener("pagehide", pauseLocal);

  publish();
  document.documentElement.classList.add("radio-ready");
  bar.hidden = false;
  watchStation(displayStation, metadataUnavailable);
})();
