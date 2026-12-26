---
layout: studio_post
toc: true
title: "Keeping a Listening History for Lounge24 Radio with ListenBrainz"
date: 2026-12-26 13:01:00 -0800
last_modified_at: 2026-12-26 13:01:00 -0800
author: Tone
description: "How I use ListenBrainz to log what airs on Lounge24 Radio, from individual AutoDJ tracks to full guest mixes, and where to find that history."
image: /assets/images/og-audio-log.png
tags:
  - listenbrainz
  - scrobbling
  - azuracast
  - lounge24
  - internet-radio
---

There’s a moment when you’ve got the radio on in the background and something makes you stop what you’re doing. By the time you get back to the player to check the title, the next track is already on. I’ve been there plenty of times. I wanted a place to look back at what Lounge24 had played.

## What gets logged

I hooked the AzuraCast station up to [my public ListenBrainz profile](https://listenbrainz.org/user/audiolord/). Scrobbling is just logging a play. A small job on the radio server reads the station’s Now Playing information and sends ListenBrainz the artist, title and the time it went on air. You’ll see Lounge24 Radio as the submission source. The job reads the station’s own playback history, so it works whether one person is tuned in or nobody has the player open.

A long DJ mix is a good example of what that history can tell you. If AzuraCast has one artist and title for the whole mix, ListenBrainz gets one entry for the mix. The individual records need a tracklist of their own. I skip station IDs and plays with missing artist or title information, so the history is easier to browse.

## Let the radio play

I wanted a long mix to show up while it’s still on air. A play can qualify once it reaches half its length or four minutes, whichever comes first. If ListenBrainz is temporarily unavailable, the job keeps the pending listen and checks for a matching entry before trying another submission. I added a health check so I can spot it if those deliveries start backing up.

I like having both places to go. The [Lounge24 player](https://www.aklein.studio/live) is where I go to hear what’s on now. The [listening history](https://listenbrainz.org/user/audiolord/) is where I go when I’m trying to place something I heard earlier. I’m also writing about the other end of that process, [how a guest mix gets from the first request to air]({% post_url 2026-12-26-building-lounge24-radio-pipeline %}).
