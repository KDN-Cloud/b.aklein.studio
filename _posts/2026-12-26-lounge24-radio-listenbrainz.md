---
layout: studio_post
toc: true
title: "Keeping a Listening History for Lounge24 Radio with ListenBrainz"
date: 2026-12-26 13:01:00 -0800
last_modified_at: 2026-12-26 18:45:00 -0800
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

I hooked the AzuraCast station up to [my public ListenBrainz profile, audiolord](https://listenbrainz.org/user/audiolord/). Scrobbling is just logging a play. I run a small job on the radio server that checks AzuraCast once a minute for what’s on air and what played recently. ListenBrainz gets the artist, title and when the track went on air. You’ll see Lounge24 Radio as the submission source. It works whether I’m tuned in, I’ve muted the player or nobody has it open.

A long DJ mix is a good example of what that history can tell you. If the station has one title for the whole mix, ListenBrainz gets one entry. The individual records need a tracklist of their own. I fixed the credits on two Tommy Badman mixes after finding their original listings. If I can’t verify an artist credit, the play can still show up under **Unknown Artist** as long as it has a title. Station IDs and plays without a title stay out of the history.

## Let the radio play

I wanted to be able to pull up ListenBrainz in the middle of a long mix and see it under **Playing now**. When AzuraCast tells me how much time is left, I pass that along so the status can last through the set. If a personal player is already reporting what I’m listening to, it gets that spot. Lounge24 can take it back after the other player’s status clears. A set without a known length can briefly fall off the profile. The station player still shows the current broadcast.

A play can go into the history once it reaches [half its length or four minutes](https://listenbrainz.readthedocs.io/en/latest/users/api/core.html#post--1-submit-listens), whichever comes first. If the station has no end time for it, it needs four minutes. If ListenBrainz is temporarily unavailable, the job holds the pending listen and checks for a matching entry before it tries again. I set up an ntfy health alert so I can spot it if those deliveries start backing up.

I like having both places to go. The [Lounge24 player](https://www.aklein.studio/live) is where I go to hear what’s on now. The [listening history](https://listenbrainz.org/user/audiolord/) is where I go when I’m trying to place something I heard earlier. I wrote separately about [how a guest mix gets from the first request to air]({% post_url 2026-12-26-building-lounge24-radio-pipeline %}).
