---
layout: studio_post
title: "Lounge24 Radio — Powered by AzuraCast"
date: 2026-03-31
last_modified_at: 2026-12-19 21:15:00 -0800
author: Anthony Klein
description: "Why I moved Lounge24 Radio from Icecast2 and MPD to AzuraCast for scheduled playlists, DJ accounts and live takeovers."
tags:
  - azuracast
  - lounge24
  - internet-radio
  - web-radio
  - docker
  - self-hosted
  - icecast
  - homelab
  - streaming
  - autodj
  - live-dj
  - radio-automation
  - internet-radio-station
  - listener-stats
  - self-hosted-radio
  - online-radio
  - icecast-streaming
  - audio-streaming
  - radio-infrastructure
  - broadcast-automation
  - lounge24-radio
---

A while back I was running a fairly manual internet radio setup — Icecast2 and MPD doing 
the heavy lifting, managed mostly from the command line. It worked, but it wasn't something 
I'd call a platform.

![The decks](https://raw.githubusercontent.com/KDN-Cloud/b.aklein.studio/main/_posts/img/lounge24-decks.jpg)

That's changed. I've moved the whole operation over to [AzuraCast](https://www.azuracast.com/), 
and it's been a significant upgrade. AzuraCast is a self-hosted web radio management platform 
that still runs Icecast under the hood, but wraps it in everything you'd actually want — a 
proper web UI, AutoDJ with playlist scheduling, live DJ takeover, listener statistics, multiple 
mount points, and more. It runs in Docker and the setup is clean.

The station is [Lounge24 Radio](https://www.aklein.studio/live) — built around a vibe of continuous music with room for
live DJ sets when the mood strikes. The goal is a place where the music doesn't stop.

You can follow along or contribute at the project repo:
[github.com/KDN-Cloud/lounge24-listen](https://github.com/KDN-Cloud/lounge24-listen)

I've since written up [the station infrastructure]({% post_url 2026-06-08-lounge24-azuracast-infrastructure %}) and [how I take over from AutoDJ with BUTT]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %}).

The decks are warm. 🎧
