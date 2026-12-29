// Read the public profile once per visit, independently of the station player.
async function loadListenHistory(card) {
  const controller = new AbortController();
  const cancel = () => controller.abort();
  document.addEventListener("log:leave", cancel, { once: true });
  const timeout = setTimeout(cancel, 8000);
  async function read(path) {
    const response = await fetch("https://api.listenbrainz.org/1/user/audiolord/" + path, {
      credentials: "omit", referrerPolicy: "no-referrer", signal: controller.signal
    });
    if (!response.ok) throw new Error("Profile unavailable");
    return (await response.json()).payload;
  }

  // Leave the profile link usable if either request fails.
  const [total, recent] = await Promise.allSettled([read("listen-count"), read("listens?count=1")]);
  clearTimeout(timeout);
  document.removeEventListener("log:leave", cancel);
  if (!card.isConnected) return;

  const count = total.value?.count;
  const first = recent.value?.oldest_listen_ts;
  if (Number.isSafeInteger(count) && count >= 0) {
    const row = card.querySelector(".listen-total");
    row.querySelector("strong").textContent = count.toLocaleString("en-US");
    let label = count === 1 ? "listen" : "listens";
    if (Number.isInteger(first) && first > 0 && first * 1000 <= Date.now() && count > 0) {
      label += " since " + new Date(first * 1000).toLocaleDateString("en-US", {
        timeZone: "America/Los_Angeles", month: "short", day: "numeric", year: "numeric"
      });
    }
    row.querySelector("span").textContent = label;
    row.hidden = false;
  }

  const track = recent.value?.listens?.[0]?.track_metadata;
  if (typeof track?.track_name === "string" && track.track_name.trim()) {
    const row = card.querySelector(".listen-recent");
    const artist = typeof track.artist_name === "string" ? track.artist_name.trim() : "";
    row.querySelector("bdi").textContent = [artist, track.track_name.trim()].filter(Boolean).join(" — ");
    row.hidden = false;
  }
}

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
  const historyCard = document.querySelector(".post-body .listen-history");
  if (historyCard) loadListenHistory(historyCard);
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

// Measure once per header resize, including when enlarged text wraps the links.
const siteHeader = document.querySelector(".site-header");
if (siteHeader && "ResizeObserver" in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--header-height", siteHeader.offsetHeight + "px");
  }).observe(siteHeader);
}

document.addEventListener("log:ready", mountPost);
mountPost();
