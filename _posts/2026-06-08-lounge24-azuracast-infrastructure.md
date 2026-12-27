---
layout: studio_post
toc: true
title: "Lounge24 Radio - AzuraCast Infrastructure Deep Dive"
date: 2026-06-08
last_modified_at: 2026-12-27 04:10:00 -0800
author: Anthony Klein
description: "How Lounge24 Radio reaches listeners and guest DJs, from the HTTPS player and encrypted Icecast input to AutoDJ, recordings and recovery."
tags:
  - azuracast
  - lounge24
  - internet-radio
  - web-radio
  - docker
  - homelab
  - cloudflare
  - self-hosted
  - networking
  - icecast
  - dns
  - reverse-proxy
  - dockhand
  - troubleshooting
  - broadcast
  - broadcast-infrastructure
  - radio-server
  - internet-radio-station
---

I moved Lounge24 Radio off the home network on September 21, 2026. If you saved the June version of this page, retire the home router settings. The station now runs AzuraCast on a Vultr VPS. I can shut down the gear in my booth and AutoDJ keeps playing.

The easiest way to make sense of the setup is to follow one record in both directions. A guest sends it to the station. The station sends it out to everyone listening. Those connections have different addresses, and I troubleshoot them separately.

## Two routes to the same station

| What you want to do | Where to go |
|---|---|
| Listen in a browser | [Studio Live](https://www.aklein.studio/live) or the [public player](https://radio.aklein.studio/public/lounge24_radio) |
| Listen in a music app | [192 kbps MP3 stream](https://radio.aklein.studio/listen/lounge24_radio/radio.mp3) |
| Broadcast an approved live slot | Icecast with TLS, host `dj.aklein.studio`, port `8445`, mount `/` |
| Send a prerecorded set | Use the private upload link in the booking email |

On the listener side, Cloudflare handles the public HTTPS connection to the radio hostname. Caddy routes the request to AzuraCast on the station server. You can listen without a Discord account.

The DJ hostname is DNS-only. My encoder connects to HAProxy over TLS. On the station host, HAProxy passes the audio to the local Liquidsoap input. That’s why the port in the [BUTT setup guide]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %}) is **8445** even if the AzuraCast panel shows **8005**. Keep the internal port private.

## Before the first record

I check the input meter with the encoder disconnected. Then I check the booked time, the guest’s own streamer login and the TLS setting. When it’s time to play, I connect and listen back on another device with headphones. A moving meter tells me the encoder has audio. Hearing the first record on the public stream tells me the rest of the path works.

For a recorded set the handoff happens earlier. The station checks the uploaded file, its length and the booking before scheduling a one-time premiere. I wrote out [the full guest workflow]({% post_url 2026-12-26-building-lounge24-radio-pipeline %}), including the cutoff times and what happens after a disconnect.

## When something sounds wrong

* **The radio plays but the DJ can’t connect.** Check the slot in Las Vegas time and use the external TLS input above. A working listener page only proves the outgoing side is available. Keep certificate verification on.
* **The DJ connects but there’s silence.** Start at the mixer output and work forward to the interface, the encoder’s selected input pair and its meters. Keep the delayed return stream out of the broadcast mix.
* **The sound changes but the old title stays up.** Compare the public player with Studio Live. The players receive title updates separately from the MP3 audio. A slow connection can delay one without interrupting the other.
* **A guest disconnects.** Listen for AutoDJ and check whether the DJ reconnects. A dropped connection can split a recording into multiple parts. I review those before sharing a replay.

## What I keep separate

The station runs a pinned AzuraCast release. I check playback, title changes and the DJ input after an upgrade. A page that loads successfully tells me very little about the first two seconds of a live handoff.

The daily station backup excludes the music library. The media and original recordings live in Dropbox, and the replay workflow keeps separate copies for review. Radio permission, an on-demand replay and a published podcast are separate decisions. Restoring the station configuration alone wouldn’t bring all the audio back.

For the story behind the move from MPD and Icecast, start with [how I chose AzuraCast]({% post_url 2026-03-31-lounge24-azuracast %}).
