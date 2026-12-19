(() => {
  const record = document.querySelector(".back-to-top");
  const ring = record.querySelector(".record-progress");
  let comments = document.querySelector(".post-comments");
  const compact = matchMedia("(max-width: 1050px)");
  let queued = false;

  function update() {
    queued = false;
    const height = document.documentElement.scrollHeight - innerHeight;
    const progress = height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0;
    record.hidden = progress < 0.25;
    if (record.hidden) return;

    // On small screens, dock beside the footer links instead of covering the editor.
    const dock = comments && compact.matches && comments.getBoundingClientRect().top < innerHeight;
    record.toggleAttribute("data-floating", !dock);
    ring.style.strokeDashoffset = String(100 - Math.round(progress * 100));
  }

  function queueUpdate() {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  }

  addEventListener("scroll", queueUpdate, { passive: true });
  addEventListener("resize", queueUpdate);
  addEventListener("pageshow", queueUpdate);
  document.addEventListener("log:ready", () => {
    comments = document.querySelector(".post-comments");
    queueUpdate();
  });
  if ("ResizeObserver" in window) new ResizeObserver(queueUpdate).observe(document.body);
  update();

  record.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    document.getElementById("top").focus({ preventScroll: true });
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  });
})();
