---
layout: studio_post
toc: true
title: "How I Broadcast Live DJ Sets with AzuraCast and BUTT"
date: 2026-12-19 19:10:00 -0800
author: Tone
description: "From my DJM-A9 to Lounge24 Radio. How to route a stereo mix into BUTT, connect to AzuraCast, check the public stream and hand the station back to AutoDJ."
tags:
  - azuracast
  - butt
  - live-broadcasting
  - icecast
  - djm-a9
  - audiofuse-16rig
  - autodj
  - lounge24
  - dj-workflow
---

Yes, the software is called BUTT. It stands for *Broadcast Using This Tool*. If you've ever tried to write a serious set of instructions for a guest DJ that starts with “Open BUTT,” you'll understand why I'm getting this out of the way early.

I run [Lounge24 Radio](https://www.aklein.studio/live) out of Las Vegas. Most of the time the station is playing music through AzuraCast's AutoDJ. When I get behind the decks, I want to be able to take over the same stream, play my set, and hand it back when I'm done.

There are three places I want to hear that first record. In the booth, in the signal I'm sending to BUTT, and on the other end of the public player. You can have a very good time in the booth while broadcasting absolutely nothing to the rest of the planet.

## Getting the mix out of the booth

Here's the stereo path through my [production desk and DJ booth]({% post_url 2026-06-07-studio-master-setup %}). I've got CDJ-3000s feeding the DJM-A9. The A9's main outputs go into channels 7/8 on my Yamaha MG16X. The stereo mix from the Yamaha feeds inputs 1/2 on the Arturia AudioFuse 16Rig, which is connected to the iMac over USB.

```text
CDJ-3000s
    ↓
DJM-A9 main L/R
    ↓
Yamaha MG16X channels 7/8
    ↓
AudioFuse 16Rig inputs 1/2
    ↓
iMac → BUTT → AzuraCast → Lounge24
```

The A9 also has a direct USB connection to the Mac. That's another way to get audio into the computer. Which path you choose matters. If I bring in a drum machine on the Yamaha, a feed taken straight off the A9 won't include it. The stereo mix off the Yamaha will, provided that channel is routed to the stereo bus.

The flip side is that **anything else assigned to that bus can end up on the air**. Check the unused channels, the mic and especially anything returning from the computer. The public player feeding back into its own broadcast is a dub delay with a fairly terrible user interface.

If you're on a controller with a built-in interface, start by checking whether its driver exposes a stereo recording output. You can skip a lot of cabling if that pair already carries the mix you want.

## Set up the audio in BUTT

Download [BUTT from Daniel Nöthen's site](https://danielnoethen.de/butt/), open **Settings** and go to **Audio**. I'd do this part with the server disconnected.

1. Select the interface receiving the mix as the primary audio device. On the analog path above, that's the AudioFuse.
2. Select stereo and check the left and right inputs. For the 16Rig path, I'm looking for the pair carrying inputs 1 and 2. Check the interface routing if the channel names don't match the sockets.
3. Use a sample rate the interface and encoder both support. A stereo MP3 stream at 44.1 kHz and 192 kbps is one starting point if the station accepts it. Check with whoever runs your station before copying encoder settings.
4. Play the loudest part of a track you know well. Watch both meters in BUTT. If the speakers are rattling and those meters aren't moving, stop here.

I like to leave some room for the blend. A single track peaking around −6 dBFS is a reasonable place to start checking levels. Bring the second deck in and watch the meters again. Two full bass lines will tell you more about your gain settings than ten minutes of a percussion intro.

If something is clipping at the mixer or the interface, fix it there first. Turning down the encoder just gives you a quieter recording of the distortion.

### A quick check before connecting

Make a short local recording in BUTT. Play a bit of deck one, cue deck two in your headphones with its channel fader down, then blend it in. Stop the recording and listen back.

You should hear the blend. You shouldn't hear the cueing. If you hear the second record while you're still hunting for the first kick, check which USB output or mixer bus you're capturing. While you're there, listen for a missing channel, a hum and any system sounds from the computer.

## Get the DJ connection details from AzuraCast

Open the station in AzuraCast and go to **Streamers/DJ Accounts**. Streaming needs to be enabled for the station. If you're setting this up for another DJ, give them their own streamer account and share the connection details privately.

In BUTT, open **Settings → Main** and add a server. Here's how I match the fields to AzuraCast's **Connection Information** panel.

| BUTT field | What goes in it |
|---|---|
| Name | A local label such as Lounge24 Live |
| Type | Icecast |
| Address | The DJ server hostname provided by the station |
| Port | The port listed for the Icecast DJ input |
| Icecast user | Your streamer username |
| Password | The password for that streamer account |
| Icecast mountpoint | The station's Mount Name, including the leading slash |
| SSL/TLS | Use the station's secure input and its matching TLS settings |

There are two addresses involved here. The listener URL is the one you send your friends. The DJ input is the one you put into BUTT. Pasting the whole public player URL into the address field is going to make for a very short set.

On my setup the mount name is `/`. Yours may be different. Copy it from the panel, including the slash. Use a TLS-enabled input for a remote connection or a trusted encrypted tunnel to the station. HTTPS on the public player only tells you about the listener side. Check with the station operator if all you have is a plain connection over the internet.

Save the profile and make sure it's selected. The [AzuraCast guide for streaming software](https://www.azuracast.com/docs/user-guide/streaming-software/) has a sample BUTT configuration. The [BUTT manual](https://danielnoethen.de/butt/release/1.42.0/butt-1.42.0_manual.html) covers devices, recording and TLS in more detail.

## Taking over from AutoDJ

The **Play** button in BUTT connects the encoder to the station. Treat it like an on-air switch. For a rehearsal, use a test station or arrange a sound check first. A successful connection can put your input on the public stream immediately.

I want the first track ready, the right channel open, and the meters moving when I connect. A few bars of percussion are handy here. They give me something easy to recognize when I check the delayed feed.

1. Start the opening track and connect in BUTT. Check that the streaming timer is running.
2. Check the station dashboard for the connected DJ.
3. Open the [public Lounge24 player](https://www.aklein.studio/live) on a phone using cellular data. Use headphones, allow for buffering and listen for the actual opening track.
4. Once you've heard it, put the phone away and mix off the booth monitors. Trying to beatmatch against an internet stream is a fun way to question everything you've learned about counting to four.

The green **LIVE** indicator on the studio site means the station is broadcasting. You'll see it during AutoDJ too. The DJ connection in AzuraCast and the audio coming out of the public stream are what tell you the takeover worked.

## When something sounds wrong

### The meters stay flat

Check the interface input meters first. If they're moving, check the selected device, stereo pair and the app's microphone permission on macOS. If they're flat too, go back one step to the Yamaha's routing and the A9's output. Follow the music from the decks forward.

### BUTT connects but the stream is quiet

Listen back to a local recording. If that's quiet too, check the send into the interface. Turning up the booth monitors won't change the level going to the encoder. If the recording sounds good, check that you're listening to the right station and give the player time to clear its buffer.

### The connection gets rejected

Check the profile, DJ account, allowed broadcast times, mount name and TLS setting against the station details. If there's a timeout instead of an authentication error, check that the DJ endpoint is reachable. A perfectly healthy station homepage can coexist with a broken DJ input. I covered that side of things in the [Lounge24 infrastructure post]({% post_url 2026-06-08-lounge24-azuracast-infrastructure %}).

### I can hear myself twice

Mute the browser return and check whether you're monitoring the interface directly and through software at the same time. If the echo is in the public stream too, trace the computer's return channels back to the recording bus.

## Giving the station back

Let the last track play out, then **disconnect the stream in BUTT**. A closed fader can leave the station broadcasting silence. Check that the streamer session ends and listen for AutoDJ to pick up on the public feed. If you recorded locally, stop the recording too and make sure the file plays before shutting everything down.

I went into the details of that handoff in [AzuraCast vs. Icecast for Self-Hosted Internet Radio]({% post_url 2026-12-19-azuracast-vs-icecast %}). If you'd rather hear a set, there's a whole [archive of my house mixes](https://www.aklein.studio/mixes).

And if you've got a deep house set you'd like to play on Lounge24, [send me a mix and a little about what you play](https://www.aklein.studio/broadcast). I'll handle the server side. You get to decide what record goes on first.
