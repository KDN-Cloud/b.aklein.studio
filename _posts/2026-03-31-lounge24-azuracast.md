---
layout: studio_post
toc: true
title: "How I Run Lounge24 Radio with AzuraCast and Dropbox"
date: 2026-03-31
last_modified_at: 2026-12-19 22:00:04 -0800
author: Tone
description: "I run Lounge24 Radio in Las Vegas. Here’s how my Dropbox music library feeds AzuraCast playlists, how AutoDJ keeps the music going and how I take over live."
tags:
  - dropbox
  - deep-house
  - liquidsoap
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

There's a perfectly good reason to have jungle, jazz, dub and deep house in the same music collection. There's also a perfectly good reason to think twice before hitting Shuffle on the whole thing at six in the morning.

That's pretty much how I think about [Lounge24 Radio](https://www.aklein.studio/live). I want to be able to walk away from the decks, come back a few hours later and still recognize the station by ear.

Hit **Play** at the bottom of this page if you want to hear what's on while you read. If I'm away from the decks, the track you're hearing started out in a folder in my Dropbox.

<img src="https://raw.githubusercontent.com/KDN-Cloud/b.aklein.studio/main/_posts/img/lounge24-decks.jpg" width="800" height="557" alt="Headphones resting on a DJ mixer between two turntables.">

## The record shelf is in Dropbox

The music files for Lounge24 live in a folder in **Dropbox**. I've connected that folder to [AzuraCast](https://azuracast.com/docs/), the self-hosted radio software I use to run the station. AzuraCast runs in Docker on the server, so the iMac in [Studio-B]({% post_url 2026-12-19-studio-b-home-dj-setup %}) can go to sleep and the station can keep playing.

The part I like is how ordinary my end of the process feels. I can be at the desk sorting music and put a track in the folder I already use for the station. Once the track shows up under **Music Files** in AzuraCast, I can preview it, check the artist and title and assign it to a playlist.

I think of it like packing a record bag for a gig. **The folder holds the collection. The playlists decide what gets a turn.**

Say I've got the original, the dub and a nine-minute extended mix of the same tune. I might want all three in the library. If you hear all three on your drive to work, I've probably got some programming to do.

## From one file to a radio station

When I'm away from the decks, **AutoDJ** keeps the station on the air. Here's how one of those records makes it to your speakers.

1. **Dropbox** holds the audio file in the folder connected to the station.
2. **AzuraCast** keeps track of the music, the playlists it belongs to and when those playlists can run.
3. **Liquidsoap**, the audio engine behind AutoDJ, plays the selection and feeds the station's stream.
4. **Icecast** delivers that stream to listeners. The player here on the blog and the one on the main studio site both tune in to Lounge24.

So when you press Play, you join the record wherever it happens to be. If you're four minutes into a gorgeous bass line and wondering what you missed, welcome to one of my favorite things about radio. Somebody else just caught the exact same four bars.

Dropbox is on the [storage side of the station](https://azuracast.com/docs/administration/storage-locations/). You don't need a Dropbox account or a link to my files. All you need is [the player](https://radio.aklein.studio/public/lounge24_radio).

## Programming the hours between sets

I grew up around Bay Area house music. These days I'm in Las Vegas, where somebody heading home after a night out and somebody making their first cup of coffee can be listening at exactly the same time. I like thinking about which record would work for both of them.

I'd start that hour with some space. A soft kick, a little swing on the hats, a Rhodes chord that hangs around for a while. Maybe follow it with a dub where the bass does most of the talking. By the time the first big vocal comes in, it means something.

[AzuraCast's playlists](https://azuracast.com/docs/user-guide/playlists/) give me a few ways to do that. General rotation keeps a pool of music available all day. I can schedule a smaller selection for a particular hour, shuffle within that selection or put the tracks in a specific order when the sequence matters. I can also drop a station ID in every so many tracks.

That last setting deserves some restraint. If you've heard me tell you what station you're listening to three times before the coffee's ready, feel free to let me know.

## What's playing, and who's still listening?

You know that moment when you catch the end of a track and the DJ moves on before you can get the name? That's why I like having the title right there on the player.

The player gets the artist and track title from AzuraCast's **Now Playing** data. If the file is tagged badly, the mistake gets a nice little spot on the front of my website. It's a good incentive to clean up the library.

On the other side of the booth, I can look back at the song history and listener reports. The first thing I'd want to check after a new late-night rotation is what actually played back to back. A chart can tell me when somebody tuned out. It can't tell me whether they hated the track or just pulled into the driveway.

## Then somebody gets behind the decks

My first version of the station ran on [Icecast and MPD]({% post_url 2022-11-26-mpd %}). I still have a soft spot for picking the next tune from a terminal. The big reason I moved to AzuraCast was that I wanted the scheduled music and a live DJ to share one station.

Each guest can have their own DJ login. When I play from home, I send the stereo mix from the booth to the station with [BUTT]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %}). Once I'm connected, you're hearing the records I'm mixing in the room. When I disconnect, AutoDJ picks up again. You stay on the same player the whole time.

That little green **LIVE** light means Lounge24 is on the air. Sometimes I'm standing between two CDJs. Sometimes I'm halfway through a cup of coffee, listening along with you.

I wrote more about [why I kept Icecast when I moved to AzuraCast]({% post_url 2026-12-19-azuracast-vs-icecast %}) and [the original server setup]({% post_url 2026-06-08-lounge24-azuracast-infrastructure %}). If you want to tune in from your own audio player, I've put the [stream and playlist links on GitHub](https://github.com/KDN-Cloud/lounge24-listen).

**What would you put on at six in the morning?** Leave me an artist and a track in the comments. And tell me which direction you're headed. Home from the club or out for coffee?
