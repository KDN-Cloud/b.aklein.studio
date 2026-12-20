---
layout: studio_post
toc: true
title: "AzuraCast vs. Icecast for Self-Hosted Internet Radio"
date: 2026-12-19 19:00:00 -0800
last_modified_at: 2026-12-20 02:58:45 -0800
author: Tone
description: "Why Tone moved Lounge24 Radio from Icecast and MPD to AzuraCast, and how the music keeps playing when a live deep house set ends."
tags:
  - azuracast
  - icecast2
  - mpd
  - autodj
  - liquidsoap
  - self-hosted-radio
  - lounge24
  - live-dj
  - deep-house
---

I can spend an hour choosing the last record of a DJ set. Then I started running a radio station and had to choose one more. What plays **thirty seconds after I leave the booth**?

I could always play one more. That's a perfectly good way to lose another hour. But if somebody's listening to [Lounge24 Radio](https://www.aklein.studio/live) when I finally call it a night, I'd like the music to keep going.

Back in 2022, I put together a little station on AWS with Icecast2, Music Player Daemon and a terminal full of playlists. These days I run AzuraCast in Docker. **Icecast is still part of my station.** What changed is who takes care of the music before I connect, while I'm mixing, and after I disconnect.

If you're trying to decide between the two, that last part is where I'd start.

## What my original Icecast setup actually did

I had two mount points. A mount point is the path at the end of a stream address. Think of each one as a separate feed you can tune into on the same server.

- **`/stream`** was for a live source coming out of the studio.
- **`/radio`** was for the music I had queued up in MPD. I used ncmpcpp to control it from the terminal.

I still like that setup. I could SSH in, move a few tracks around and see exactly what was coming up. There's something pretty satisfying about programming a deep house station from a terminal. I realize that sentence may have narrowed the audience a little.

The important bit is that **MPD was playing the music**. Icecast accepted the audio and made it available to listeners. If MPD stopped sending audio, Icecast had no idea which record I wanted to play next.

I kept the [original Icecast2 and MPD write-up]({% post_url 2022-11-26-mpd %}) around because it's a good starting point if you want to build something small and understand every piece.

## How I'd switch between a live DJ and MPD on Icecast

Say you're running a station for a few friends. You have a continuous playlist on one mount and a live show every Saturday on the other. You want to give everyone one link.

Icecast has a useful feature for this. A live mount can have a **fallback mount**. When the live source disappears, Icecast can move the listeners to the backup feed. With fallback override enabled, it can move them back when the live source returns.

Here's a stripped-down example using the names from my old setup. This fragment belongs inside the Icecast configuration alongside the other mount definitions.

```xml
<mount type="normal">
    <mount-name>/stream</mount-name>
    <fallback-mount>/radio</fallback-mount>
    <fallback-override>1</fallback-override>
</mount>
```

The part that's easy to miss is **which URL you give out**. Point the player at `/stream`. Keep MPD feeding `/radio` while you're on the air. That way, even somebody who tunes in halfway through my set reaches the live source first.

Before putting that on a public station, I'd run through a whole show in about two minutes on a test server.

1. Start the playlist source and open the live mount with a separate player. You should hear the playlist.
2. Connect the live encoder with a different track. Listen for the change in that same player.
3. Disconnect the encoder. Leave the player alone and check that the playlist comes back.
4. Repeat it with a phone. Check that the music comes back on both devices.

Use the same stream format on both mounts and test the actual players you care about. [Icecast documents the fallback options here](https://icecast.org/docs/icecast-2.4.1/config-file.html). There's a limit to what this arrangement can do. An encoder happily sending silence is still connected. Pulling the fader down and disconnecting the source are two very different ways to end a show.

## What AzuraCast changed for Lounge24

Once I started thinking about scheduled programming and other DJs playing on the station, I wanted to spend less time managing the handoff myself. With AzuraCast I can handle the music library, playlist rotation, DJ accounts and broadcast history in one place.

Follow either side of this diagram down to the headphones. The part that changes when I start my set is right in the middle.

{% include station-handoff.html %}

Say you're driving home with Lounge24 on. **Liquidsoap** is playing a track from [one of my scheduled playlists]({% post_url 2026-03-31-lounge24-azuracast %}). I connect from the booth using BUTT, and Liquidsoap switches to my live mix. When I disconnect, AutoDJ picks up again.

**Icecast** keeps sending the broadcast to the same player through all of that. The only person who needs to touch a button when I finish my set is me.

That distinction cleared up a lot for me. I can select **Icecast** in my broadcast software and still be connecting to Liquidsoap. That's the connection mode the encoder uses. AzuraCast's [Streamers and DJs guide](https://www.azuracast.com/docs/user-guide/streamers-and-djs/) explains how the pieces fit together.

## Programming a night of house music

Here's how I'd plan a two-hour guest slot. Start with a regular rotation that can carry the station on its own. Give the half hour before the set some thought too. If the guest is opening with soulful house, I'd rather hand them a warm room than finish a peak-time set thirty seconds before they connect.

Then I'd give the guest their own DJ account, check the station time zone against the time on the flyer, and agree on a sound check. I want to know what happens if they're ten minutes late and what plays if their connection drops ten minutes early.

The easiest thing to overlook is the music **after** the set. A long blend into a beautiful last record deserves a decent follow-up. AutoDJ will do exactly what you programmed. If the next thing in rotation is a station ID that's twice as loud as the record, well, you programmed that too.

## Which setup would I pick?

| If I wanted to… | I'd start with… |
|---|---|
| Broadcast one live set from a mixer | Icecast and an encoder |
| Run a personal station from a Linux box | Icecast, MPD and ncmpcpp |
| Write my own rules for switching sources | Icecast with Liquidsoap or custom automation |
| Schedule playlists and bring on guest DJs | AzuraCast |
| Run Lounge24 around the clock | AzuraCast with AutoDJ |

There's a trade-off. I had fewer moving parts with the old setup. With AzuraCast, a working web dashboard, the audio services, the database and the media library all matter. I want a backup I can restore and a way to check the station from outside the network after an update. Seeing a bunch of healthy containers is encouraging. Hearing a record come out of my phone is considerably more encouraging.

Bandwidth is worth doing the math on, too. At a hypothetical 128 kbps, one listener for an hour uses about 57.6 MB of audio. Twenty listeners for the same hour use roughly 1.15 GB before overhead. The number that matters here is how long people stay tuned in. I happen to be rooting for the expensive outcome.

## Where I'd start if I were building it today

For a one-off show, I'd get a single source playing through Icecast and make sure somebody outside my network could hear it. For a station that keeps going when the booth is empty, I'd start with AzuraCast, one working playlist and one DJ account. I'd prove the handoff before importing the rest of the library.

I wrote up the [Lounge24 infrastructure]({% post_url 2026-06-08-lounge24-azuracast-infrastructure %}) separately for anyone who's interested in the Docker and networking side. For the view from the booth, here's [how I send a live set to AzuraCast with BUTT]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %}).

Which brings me back to that last record. Pick the last track on [one of my deep house sets](https://www.aklein.studio/mixes). Imagine you're taking over [the booth in Studio-B]({% post_url 2026-12-19-studio-b-home-dj-setup %}) as it fades out.

**What would you play next?** [Send me the mix title and your pick](mailto:studio@aklein.pro?subject=Lounge24%20next%20record). I'm curious whether you'd keep the groove going or turn the whole night around.
