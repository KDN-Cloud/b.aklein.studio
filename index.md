---
layout: default
title: "TONE // AUDIO_LOG"
author: Tone
description: "Listen to deep house mixes by Tone, a Las Vegas DJ and musician with Bay Area roots. Tour Studio-B, tune in to Lounge24 Radio or get in touch about a set."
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
    <p>I’m <a href="{{ site.data.authors.Tone.url }}" target="_blank" rel="author noopener noreferrer">Tone</a>, a DJ and musician based in Las Vegas with Bay Area roots. Deep house is at the heart of what I play, and I’m always digging for sounds from across the underground. I write about the records I play, the music I make in Studio-B, and what it takes to keep <a href="https://www.aklein.studio/live" target="_blank" rel="noopener noreferrer">Lounge24 Radio</a> on the air.</p>
    <div class="home-actions">
      <a class="studio-button studio-button-primary" href="https://www.aklein.studio/mixes" target="_blank" rel="noopener noreferrer">Hear my mixes <span aria-hidden="true">↗</span></a>
      <a class="studio-button" href="https://soundcloud.com/tonelv" target="_blank" rel="noopener noreferrer">SoundCloud <span aria-hidden="true">↗</span></a>
      <a class="studio-button" href="#transmissions">Browse posts <span aria-hidden="true">↓</span></a>
    </div>
  </div>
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
