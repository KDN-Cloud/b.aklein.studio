// Only enhance blog navigation while listening. The header, radio and footer
// stay in the document. Each new article mounts its own post tools and thread.
(() => {
  const bar = document.querySelector(".radio");
  const currentPath = () => location.pathname + location.search;
  const meta = 'link[rel="canonical"], meta[name="description"], meta[name="keywords"], meta[name="author"], meta[property^="og:"], meta[property^="article:"], meta[property^="twitter:"], meta[name^="twitter:"], script[type="application/ld+json"]';
  const threadSizes = new Map();
  let displayed = currentPath();
  let request;
  let saving = false;
  let scrollTimer;
  let stopRestoring;

  // Remark42 and article controls resize independently. Layout shifts can
  // change scrollY, so only actual reader input should cancel restoration.
  function restorePosition(main, y) {
    const atEnd = history.state?.radioEnd === true;
    const restore = () => window.scrollTo(0, atEnd ? document.documentElement.scrollHeight : y);
    restore();
    if ((!atEnd && scrollY >= y - 1) || !("ResizeObserver" in window)) return;

    const input = new AbortController();
    const resize = new ResizeObserver(restore);
    const timer = setTimeout(finish, 6000);
    function finish() {
      clearTimeout(timer);
      resize.disconnect();
      input.abort();
      stopRestoring = null;
    }
    stopRestoring = finish;
    for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) {
      window.addEventListener(type, finish, { passive: true, signal: input.signal });
    }
    resize.observe(main);
  }

  function savePosition() {
    clearTimeout(scrollTimer);
    if (saving && displayed === currentPath() && history.state?.radioY !== scrollY) {
      const radioEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      history.replaceState({ ...history.state, radioY: scrollY, radioEnd }, "");
    }
  }

  window.addEventListener("scroll", () => {
    if (!saving || request) return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(savePosition, 120);
  }, { passive: true });

  function cancelVisit() {
    stopRestoring?.();
    clearTimeout(scrollTimer);
    if (!request) return;
    request.abort();
    request = null;
    document.getElementById("main-content").removeAttribute("aria-busy");
  }

  async function visit(url, back) {
    const controller = new AbortController();
    request = controller;
    const timeout = setTimeout(() => controller.abort("timeout"), 12000);
    const main = document.getElementById("main-content");
    main.setAttribute("aria-busy", "true");
    try {
      const response = await fetch(url.pathname + url.search, {
        signal: controller.signal, mode: "same-origin", redirect: "error"
      });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("text/html")) {
        throw new Error("Page unavailable");
      }
      const page = new DOMParser().parseFromString(await response.text(), "text/html");
      if (request !== controller) return;
      const next = page.querySelector("main#main-content");
      if (!next || next.querySelector("script") || !page.querySelector(".radio") || !next.querySelector(".post-shell, .post-index")) {
        throw new Error("Use full page");
      }

      const y = back ? history.state?.radioY : undefined;
      if (!back) {
        saving = true;
        history.scrollRestoration = "manual";
        savePosition();
        history.pushState({ radioY: 0 }, "", url);
      }
      // Remember only geometry, never the frame or its contents. A short
      // placeholder lets the browser restore the footer before the iframe loads.
      const thread = main.querySelector("#remark42");
      if (thread?.querySelector("iframe")) {
        const { width, height } = thread.getBoundingClientRect();
        threadSizes.set(displayed, { width, height });
      }
      displayed = currentPath();
      document.dispatchEvent(new Event("log:leave"));
      main.replaceWith(next);
      const saved = back && threadSizes.get(displayed);
      const widget = next.querySelector("#remark42");
      if (saved && widget && widget.getBoundingClientRect().width === saved.width) {
        widget.style.minHeight = saved.height + "px";
        setTimeout(() => widget.style.removeProperty("min-height"), 5000);
      }
      document.title = page.title;
      document.head.querySelectorAll(meta).forEach(node => node.remove());
      page.head.querySelectorAll(meta).forEach(node => document.head.appendChild(node));
      const home = document.querySelector(".site-nav a");
      if (next.querySelector(".post-index")) home.setAttribute("aria-current", "page");
      else home.removeAttribute("aria-current");

      next.focus({ preventScroll: true });
      if (!Number.isFinite(y)) window.scrollTo(0, 0);
      document.dispatchEvent(new Event("log:ready"));
      if (Number.isFinite(y)) restorePosition(next, y);
      if (!Number.isFinite(y) && url.hash) {
        document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView();
      }
    } catch {
      if (request !== controller) return;
      if (back || displayed === url.pathname + url.search) location.replace(url);
      else location.assign(url);
    } finally {
      clearTimeout(timeout);
      if (request === controller) {
        request = null;
        main.removeAttribute("aria-busy");
      }
    }
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download") ||
        (link.target && link.target !== "_self")) return;
    cancelVisit();
    const url = new URL(link.href);
    if (url.origin !== location.origin || (url.pathname !== "/" && !url.pathname.endsWith(".html"))) return;
    if (url.pathname + url.search === displayed && url.hash) {
      savePosition();
      return;
    }
    if (!bar.classList.contains("is-active")) return;
    if (url.href === location.href && displayed === currentPath()) {
      event.preventDefault();
      document.getElementById("top").focus({ preventScroll: true });
      window.scrollTo(0, 0);
      return;
    }
    event.preventDefault();
    visit(url, false);
  });

  window.addEventListener("popstate", () => {
    cancelVisit();
    if (displayed !== currentPath()) {
      visit(new URL(location.href), true);
    } else if (saving && Number.isFinite(history.state?.radioY)) {
      window.scrollTo(0, history.state.radioY);
    }
  });
})();
