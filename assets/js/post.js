function mountPost() {
  // Cover custom HTML too, including posts swapped in during playback.
  for (const link of document.querySelectorAll("a[href]:not([download])")) {
    if (!(link instanceof HTMLAnchorElement) || link.origin === location.origin ||
        (link.protocol !== "https:" && link.protocol !== "http:")) continue;
    link.target = "_blank";
    link.relList.add("noopener", "noreferrer");
    if (!link.hasAttribute("aria-describedby")) link.setAttribute("aria-describedby", "new-tab-hint");
  }

  if (!document.querySelector(".post-shell")) return;
  const share = document.querySelector("[data-share-url]");
  const status = document.querySelector(".share-status");

  if (share && (navigator.share || navigator.clipboard?.writeText)) {
    share.hidden = false;
    share.addEventListener("click", async () => {
      const { shareTitle: title, shareUrl: url } = share.dataset;
      status.textContent = "";
      try {
        if (navigator.share) {
          try {
            await navigator.share({ title, url });
            return;
          } catch (error) {
            if (error.name === "AbortError") return;
          }
        }
        await navigator.clipboard.writeText(url);
        status.textContent = "Link copied.";
      } catch {
        status.textContent = "Could not share this link.";
      }
    });
  }

  // Keep scrollable examples reachable by keyboard at narrow widths.
  const scrollRegions = document.querySelectorAll(".post-body pre, .post-body table");
  const resize = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      if (target.scrollWidth > target.clientWidth) target.tabIndex = 0;
      else target.removeAttribute("tabindex");
    }
  });
  document.addEventListener("log:leave", () => resize.disconnect(), { once: true });
  for (const region of scrollRegions) resize.observe(region);

  const toc = document.querySelector(".post-toc[data-toc-root]");
  const list = toc?.querySelector(".post-toc-list");
  const headings = document.querySelectorAll("#post-body h2[id]");
  if (!list || !headings.length) return;

  for (const heading of headings) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent;
    item.appendChild(link);
    list.appendChild(item);
  }
  toc.classList.remove("is-empty");
}

document.addEventListener("log:ready", mountPost);
mountPost();
