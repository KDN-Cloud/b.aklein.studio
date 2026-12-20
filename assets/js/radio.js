(() => {
  const bar = document.querySelector(".radio");
  const audio = bar.querySelector("audio");
  const play = bar.querySelector(".radio-play");
  const size = bar.querySelector(".radio-size");
  const volume = bar.querySelector("input");
  const track = bar.querySelector(".radio-track");
  const badge = bar.querySelector(".radio-status");
  const feedback = bar.querySelector(".radio-feedback");
  const station = "https://radio.aklein.studio";
  let remote = null;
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
  let poll;
  let pending;
  let timeout;

  function showStatus() {
    const fresh = Date.now() - confirmed < 90000;
    const text = bar.classList.contains("is-playing") ? "Live" : fresh ? status : "";
    if (badge.textContent !== text) badge.textContent = text;
    bar.classList.toggle("is-live", text === "Live");
    if (!fresh) track.textContent = track.title = "Tone Studio";
  }

  async function nowPlaying() {
    if (document.hidden || pending) return;
    clearTimeout(poll);
    const request = new AbortController();
    pending = request;
    const limit = setTimeout(() => request.abort(), 9000);
    try {
      const response = await fetch(station + "/api/nowplaying/lounge24_radio", {
        signal: request.signal, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer"
      });
      if (!response.ok) return;
      const data = await response.json();
      const live = data?.is_online === true || data?.live?.is_live === true;
      if (!live && data?.is_online !== false) return;
      const song = data.now_playing?.song;
      const name = [song?.artist, song?.title].filter(value => typeof value === "string" && value.trim()).join(" — ");
      track.textContent = track.title = live && name ? name : "Tone Studio";
      confirmed = Date.now();
      status = live ? "Live" : "Offline";
    } catch {
      // An unavailable metadata feed cannot establish that the station is offline.
    } finally {
      clearTimeout(limit);
      pending = null;
      showStatus();
      if (!document.hidden) poll = setTimeout(nowPlaying, intent ? 30000 : 60000);
    }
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

  // Keep the original player alive even if cross-tab messaging is disabled.
  function studioLinks() {
    document.querySelectorAll("a[href]").forEach(link => {
      if (link.hasAttribute("download")) return;
      if (!intent) {
        if (link.hasAttribute("data-radio-tab")) {
          link.removeAttribute("target");
          link.removeAttribute("data-radio-tab");
        }
        return;
      }
      if (link.target || !["https://aklein.studio", "https://www.aklein.studio"].includes(link.origin)) return;
      link.setAttribute("data-radio-tab", "");
      link.relList.add("noopener");
      link.target = "_blank";
    });
  }
  document.addEventListener("log:ready", studioLinks);

  function publish() {
    sendControl("state", { active: intent, playing: intent && bar.classList.contains("is-playing"), volume: Number(volume.value) });
  }

  function updateVolume(level) {
    volume.value = String(level);
    setVolume();
  }

  function pauseLocal() {
    setResumePending(false);
    if (intent) stop();
  }

  function reflect(state) {
    if (intent) return;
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
    studioLinks();
  }

  function stop(error = "") {
    setResumePending(false);
    ++attempt;
    clearTimeout(timeout);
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

  async function start(resuming = false) {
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

  audio.addEventListener("playing", () => {
    if (!intent || audio.paused) return;
    clearTimeout(timeout);
    message("");
    bar.classList.add("is-playing");
    publish();
    channel?.postMessage("playing");
    showStatus();
    nowPlaying();
  });
  audio.addEventListener("waiting", buffering);
  audio.addEventListener("error", () => { if (audio.error) failed(); });
  audio.addEventListener("ended", failed);
  audio.addEventListener("pause", () => { if (audio.paused && intent) stop(); });
  // Some mobile browsers leave volume control to the device.
  function setVolume() {
    try {
      audio.volume = Number(volume.value);
      if (Math.abs(audio.volume - Number(volume.value)) < 0.001) return;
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
  size.addEventListener("click", () => minimize(!bar.classList.contains("is-mini")));

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTimeout(poll);
    else nowPlaying();
  });
  window.addEventListener("pagehide", () => {
    pauseLocal();
    clearTimeout(poll);
    pending?.abort();
  });
  window.addEventListener("pageshow", event => { if (event.persisted) nowPlaying(); });

  publish();
  document.documentElement.classList.add("radio-ready");
  bar.hidden = false;
  nowPlaying();
})();
