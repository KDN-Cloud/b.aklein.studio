---
layout: default
title: "TONE // AUDIO_LOG"
author: Anthony Klein
description: A music studio log covering deep house, underground DJ culture, home studio gear, production experiments, Lounge24 Radio, and self-hosted audio infrastructure.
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
    <p>Notes behind the music, the gear, Lounge24 Radio, and the studio build as it keeps evolving.</p>
    <a class="studio-button studio-button-primary" href="#transmissions">Browse posts <span aria-hidden="true">↓</span></a>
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
