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

  function setIntent(active) {
    intent = active;
    bar.classList.toggle("is-active", active);
    const label = active ? "Pause" : "Play";
    play.querySelector("span").textContent = label;
    play.setAttribute("aria-label", label + " Lounge24 Radio");
  }

  function stop(error = "") {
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
  }

  function failed() {
    if (intent) stop("Tap play to retry");
  }

  function buffering() {
    if (!intent) return;
    bar.classList.remove("is-playing");
    message("Connecting…");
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
    if (event.data === "playing" && intent) stop();
  });

  play.addEventListener("click", async () => {
    if (intent) return stop();
    const current = ++attempt;
    setIntent(true);
    buffering();
    audio.src = station + "/listen/lounge24_radio/radio.mp3?t=" + Date.now();
    try {
      await audio.play();
    } catch {
      if (current === attempt) failed();
    }
  });

  audio.addEventListener("playing", () => {
    if (!intent || audio.paused) return;
    clearTimeout(timeout);
    message("");
    bar.classList.add("is-playing");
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
  volume.addEventListener("input", setVolume);
  size.addEventListener("click", () => minimize(!bar.classList.contains("is-mini")));

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTimeout(poll);
    else nowPlaying();
  });
  window.addEventListener("pagehide", () => {
    if (intent) stop();
    clearTimeout(poll);
    pending?.abort();
  });
  window.addEventListener("pageshow", event => { if (event.persisted) nowPlaying(); });

  document.documentElement.classList.add("radio-ready");
  bar.hidden = false;
  nowPlaying();
})();
