(() => {
  const widget = document.getElementById("remark42");
  const status = document.getElementById("comments-status");
  const retry = document.getElementById("comments-retry");
  const host = widget.dataset.host.replace(/\/$/, "");

  window.remark_config = {
    host,
    site_id: widget.dataset.siteId,
    url: widget.dataset.pageUrl,
    page_title: widget.dataset.pageTitle,
    theme: "dark",
    no_footer: true,
    simple_view: true,
    show_email_subscription: false,
    custom_properties: { "--font-family": "Inter, system-ui, sans-serif" },
  };

  function load() {
    retry.hidden = true;
    status.hidden = true;

    const script = document.createElement("script");
    script.type = "module";
    script.src = host + "/web/embed.mjs";
    script.addEventListener("error", () => {
      script.remove();
      status.textContent = "Comments are temporarily unavailable.";
      status.hidden = false;
      retry.hidden = false;
    }, { once: true });
    document.head.appendChild(script);
  }

  retry.addEventListener("click", load);
  const section = widget.closest(".post-comments");
  let observer;

  function start() {
    observer?.disconnect();
    window.removeEventListener("hashchange", openLinkedComment);
    load();
  }

  // The email fragment targets a comment inside the iframe. Until the
  // widget loads, the browser has no matching anchor in the article.
  function openLinkedComment() {
    if (!location.hash.startsWith("#remark42__comment-")) return false;
    section.scrollIntoView({ block: "start" });
    start();
    return true;
  }

  if (openLinkedComment()) return;
  if (!("IntersectionObserver" in window)) {
    start();
    return;
  }

  window.addEventListener("hashchange", openLinkedComment);
  observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) start();
  }, { rootMargin: "250px" });
  observer.observe(section);
})();
