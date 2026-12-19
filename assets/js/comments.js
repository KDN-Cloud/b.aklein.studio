(() => {
  const thread = document.getElementById("cusdis_thread");
  const status = document.getElementById("comments-status");
  const retry = document.getElementById("comments-retry");
  const stylesheet = new URL("../css/comments.css", document.currentScript.src);
  const scriptUrl = new URL("/js/cusdis.es.js", thread.dataset.host);

  let timeout;
  let loader;
  let cleanup = () => {};

  function unavailable() {
    window.clearTimeout(timeout);
    cleanup();
    loader?.remove();
    thread.replaceChildren();
    status.hidden = false;
    status.textContent = "Comments are temporarily unavailable.";
    retry.hidden = false;
  }

  function render() {
    window.CUSDIS.renderTo(thread);
    const iframe = thread.querySelector("iframe");
    if (!iframe) return unavailable();
    iframe.title = "Comments";
    let stopWatching = () => {};
    cleanup = () => {
      iframe.removeEventListener("load", onFrameLoad);
      stopWatching();
    };

    function onFrameLoad() {
      const doc = iframe.contentDocument;
      const content = doc?.getElementById("root");
      if (!content) return unavailable();
      stopWatching();

      const style = doc.createElement("link");
      style.rel = "stylesheet";
      style.href = stylesheet.href;
      style.addEventListener("error", unavailable, { once: true });
      style.addEventListener("load", () => {
        if (!iframe.isConnected) return;
        let loaded = false;
        let fieldCount = 0;

        const update = () => {
          if (!content.querySelector("textarea")) {
            if (loaded) unavailable();
            return;
          }

          // Cusdis emits label[for] but some releases omit matching field IDs.
          for (const label of content.querySelectorAll("label[for]")) {
            if (label.control) continue;
            const field = label.parentElement.querySelector("input, textarea");
            if (!field) continue;
            field.id = `comment-field-${++fieldCount}`;
            label.htmlFor = field.id;
          }

          for (const link of content.querySelectorAll('a[href]')) {
            if (link.target === "_blank") continue;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
          }

          const height = Math.ceil(doc.body.getBoundingClientRect().height);
          iframe.style.setProperty("--comments-height", `${height}px`);
          iframe.classList.add("comments-ready");
          status.hidden = true;
          loaded = true;
          window.clearTimeout(timeout);
        };

        const resize = new ResizeObserver(update);
        resize.observe(doc.body);
        const mutations = new MutationObserver(update);
        mutations.observe(content, { childList: true, subtree: true });
        stopWatching = () => {
          resize.disconnect();
          mutations.disconnect();
        };
        update();
      }, { once: true });
      doc.head.appendChild(style);
    }

    iframe.addEventListener("load", onFrameLoad);
  }

  function load() {
    retry.hidden = true;
    status.hidden = false;
    status.textContent = "Loading comments…";
    timeout = window.setTimeout(unavailable, 10000);

    if (window.CUSDIS?.renderTo) {
      render();
      return;
    }

    window.CUSDIS_PREVENT_INITIAL_RENDER = true;
    loader = document.createElement("script");
    loader.src = scriptUrl.href;
    loader.addEventListener("load", () => {
      if (typeof window.CUSDIS?.renderTo === "function") render();
      else unavailable();
    }, { once: true });
    loader.addEventListener("error", unavailable, { once: true });
    document.head.appendChild(loader);
  }

  retry.addEventListener("click", load);
  load();
})();
