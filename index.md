---
layout: default
title: "TONE // AUDIO_LOG"
author: Tone
description: "Practical guides to Rekordbox Stems, MIDI mapping, AzuraCast, Icecast and AutoDJ from Tone, the Las Vegas DJ behind Lounge24 Radio."
seo:
  name: "Tone Audio Log"
  links:
    - https://www.aklein.studio/
    - https://www.aklein.studio/profile
    - https://soundcloud.com/tonelv
    - https://www.youtube.com/@tone-1111
keywords:
  - deep house DJ
  - underground electronic music
  - jungle music
  - music production workflows
  - DJ workflows
  - DJ studio setup
  - home studio
  - sound design
  - internet radio
  - self-hosted radio
  - Lounge24
  - AzuraCast
  - Rekordbox
  - Ableton
  - live streaming for DJs
---

<section class="home-hero" aria-labelledby="home-title">
  <div class="home-hero-inner">
    <p class="eyebrow">Tone Studio / Las Vegas</p>
    <h1 id="home-title">Audio Log</h1>
    <p>I’m <a href="{{ site.data.authors.Tone.url }}" target="_blank" rel="author noopener noreferrer">Tone</a>, a DJ and musician based in Las Vegas with Bay Area roots. Deep house is at the heart of what I play, and I’m always digging for sounds from across the underground. Here I share what I learn in Studio-B, from mapping Rekordbox Stems to running <a href="https://www.aklein.studio/live" target="_blank" rel="noopener noreferrer">Lounge24 Radio</a> with AzuraCast.</p>
    <div class="home-actions">
      <a class="studio-button studio-button-primary" href="https://www.aklein.studio/mixes" target="_blank" rel="noopener noreferrer">Hear my mixes <span aria-hidden="true">↗</span></a>
      <a class="studio-button" href="https://soundcloud.com/tonelv" target="_blank" rel="noopener noreferrer">SoundCloud <span aria-hidden="true">↗</span></a>
      <a class="studio-button" href="#transmissions">Browse posts <span aria-hidden="true">↓</span></a>
      <a class="studio-button" href="https://discord.gg/B3bgUFpkTr" target="_blank" rel="noopener noreferrer" aria-describedby="new-tab-hint">
        <svg viewBox="0 0 64 48" width="20" height="15" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M40.575 0C39.9562 1.09866 39.4006 2.2352 38.8954 3.397C34.0967 2.67719 29.2096 2.67719 24.3982 3.397C23.9057 2.2352 23.3374 1.09866 22.7186 0C18.2104 0.770324 13.8157 2.12155 9.64839 4.02841C1.38951 16.2652 -0.845688 28.1863 0.265599 39.9432C5.10222 43.517 10.5197 46.2447 16.2909 47.9874C17.5916 46.2447 18.7407 44.3883 19.7257 42.4562C17.8568 41.7616 16.0509 40.8903 14.3208 39.88C14.7755 39.5517 15.2175 39.2107 15.6468 38.8824C25.7873 43.6559 37.5316 43.6559 47.6847 38.8824C48.1141 39.236 48.5561 39.577 49.0107 39.88C47.2806 40.9029 45.4748 41.7616 43.5931 42.4688C44.5781 44.4009 45.7273 46.2573 47.028 48C52.7991 46.2573 58.2167 43.5422 63.0533 39.9684C64.3666 26.3299 60.8055 14.5099 53.6452 4.04104C49.4905 2.13418 45.0959 0.782952 40.5876 0.0252565L40.575 0ZM21.1401 32.7072C18.0209 32.7072 15.4321 29.8785 15.4321 26.3804C15.4321 22.8824 17.9199 20.041 21.1275 20.041C24.3351 20.041 26.886 22.895 26.8354 26.3804C26.7849 29.8658 24.3224 32.7072 21.1401 32.7072ZM42.1788 32.7072C39.047 32.7072 36.4834 29.8785 36.4834 26.3804C36.4834 22.8824 38.9712 20.041 42.1788 20.041C45.3864 20.041 47.9246 22.895 47.8741 26.3804C47.8236 29.8658 45.3611 32.7072 42.1788 32.7072Z" />
        </svg>
        Join Discord
      </a>
    </div>
  </div>
</section>

<section class="post-index guide-index" aria-labelledby="guide-title">
  <h2 id="guide-title">DJ &amp; radio guides</h2>
  <ul class="post-list">
    <li><a class="post-list-link post-list-link--guide" href="{% post_url 2023-07-04-midi-mappings %}"><span>Rekordbox Stems MIDI mappings for DDJ-FLX4 and AKAI LPD8 MK2</span><span class="post-list-arrow" aria-hidden="true">→</span></a></li>
    <li><a class="post-list-link post-list-link--guide" href="{% post_url 2026-12-19-azuracast-vs-icecast %}"><span>AzuraCast vs. Icecast and how AutoDJ keeps the stream going</span><span class="post-list-arrow" aria-hidden="true">→</span></a></li>
    <li><a class="post-list-link post-list-link--guide" href="{% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %}"><span>Broadcast live DJ sets with AzuraCast and BUTT</span><span class="post-list-arrow" aria-hidden="true">→</span></a></li>
  </ul>
</section>

<section class="post-index" id="transmissions" aria-labelledby="transmissions-title">
  <h2 id="transmissions-title">Latest transmissions</h2>
  <ul class="post-list">
    {% for post in site.posts %}
      <li>
        <a class="post-list-link" href="{{ post.url | relative_url }}">
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %d, %Y" }}</time>
          <span>{{ post.title | escape }}</span>
          <span class="post-list-arrow" aria-hidden="true">→</span>
        </a>
      </li>
    {% endfor %}
  </ul>
</section>
