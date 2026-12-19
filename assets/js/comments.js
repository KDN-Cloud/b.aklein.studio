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
  if (!("IntersectionObserver" in window)) {
    load();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    load();
  }, { rootMargin: "250px" });
  observer.observe(widget.closest(".post-comments"));
})();
