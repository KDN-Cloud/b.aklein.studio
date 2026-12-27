---
layout: studio_post
toc: true
title: "How I Broadcast Live DJ Sets with AzuraCast and BUTT"
date: 2026-12-19 19:10:00 -0800
last_modified_at: 2026-12-27 04:10:00 -0800
author: Tone
description: "Follow Tone’s live DJ signal from a Pioneer DJM-A9 in Las Vegas to Lounge24 Radio. Set up BUTT, check the AzuraCast stream and hand it back to AutoDJ."
image: /assets/images/studio-b-pioneer-dj.webp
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

The first record is playing. The meters are bouncing. Both booth speakers sound great. If I asked you right now whether anybody listening on their phone could hear it, how would you know?

I run [Lounge24 Radio](https://www.aklein.studio/live) out of Las Vegas. Most of the day, AzuraCast's AutoDJ picks the next track from a playlist. When I take over for a live set, I want to hear my opening record in three places. First in the booth, then in the mix leaving the Mac, and finally on a phone with the Wi-Fi turned off.

The software in the middle is called BUTT, short for *Broadcast Using This Tool*. If you've ever tried to write serious instructions for a guest DJ that start with “Open BUTT,” you'll understand why I got that out of the way early.

## Getting the mix out of the booth

In [Studio-B, my home DJ studio]({% post_url 2026-12-19-studio-b-home-dj-setup %}), two CDJ-3000s feed the DJM-A9. The A9's **MASTER 1 L/R** outputs go into **LINE 15/16** on my Yamaha MG16X. From there, STEREO OUT L/R feeds inputs 1/2 on the Arturia AudioFuse 16Rig, which is connected to the iMac over USB.

{% include booth-signal.html %}

There's a second path in [my wiring notes]({% post_url 2026-06-07-studio-master-setup %}). The A9 also connects directly to the Mac over USB. If I bring in a drum machine on the Yamaha, a feed taken straight off the A9 won't include it. The stereo mix off the Yamaha will, provided that channel is routed to the stereo bus.

The flip side is that **anything else assigned to that bus can end up on the air**. Check the unused channels, the mic and especially anything returning from the computer. The public player feeding back into its own broadcast is a dub delay with a fairly terrible user interface.

If you're on a controller with a built-in interface, start by checking whether its driver exposes a stereo recording output. You can skip a lot of cabling if that pair already carries the mix you want.

## Set up the audio in BUTT

Download [BUTT from Daniel Nöthen's site](https://danielnoethen.de/butt/), open **Settings** and go to **Audio**. I'd do this part with the server disconnected.

1. Select the interface receiving the mix as the primary audio device. On the analog path above, that's the AudioFuse.
2. Select stereo and check the left and right inputs. For the 16Rig path, I'm looking for the pair carrying inputs 1 and 2. Check the interface routing if the channel names don't match the sockets.
3. Use a sample rate the interface and encoder both support. A stereo MP3 stream at 44.1 kHz and 192 kbps is one starting point if the station accepts it. Check with whoever runs your station before copying encoder settings.
4. Play the loudest part of a track you know well. Watch both meters in BUTT. If the speakers are rattling and those meters aren't moving, stop here.

<figure class="studio-photo broadcast-ui">
  <a href="{{ '/assets/images/butt-streaming-meters.webp' | relative_url }}" target="_blank" rel="noopener noreferrer"><img src="{{ '/assets/images/butt-streaming-meters.webp' | relative_url }}" width="860" height="212" loading="lazy" decoding="async" alt="BUTT on macOS with the Streaming tab selected, green activity on both L and R meters, and separate Record, Stop and Play buttons."></a>
  <figcaption>BUTT 1.47 on the Mac. Both meters are moving while I’m still disconnected. The red circle records locally. The triangle connects to the station. I like to find out which is which before anyone’s listening.</figcaption>
</figure>

I like to leave some room for the blend. A single track peaking around −6 dBFS is a reasonable place to start checking levels. Bring the second deck in and watch the meters again. Two full bass lines will tell you more about your gain settings than ten minutes of a percussion intro.

If something is clipping at the mixer or the interface, fix it there first. Turning down the encoder just gives you a quieter recording of the distortion.

### A quick check before connecting

Make a short local recording in BUTT. Play a bit of deck one, cue deck two in your headphones with its channel fader down, then blend it in. Stop the recording and listen back.

You should hear the blend. You shouldn't hear the cueing. If you hear the second record while you're still hunting for the first kick, check which USB output or mixer bus you're capturing. While you're there, listen for a missing channel, a hum and any system sounds from the computer.

## Get the DJ connection details from AzuraCast

If you’re playing an [Open Decks guest slot](https://www.aklein.studio/broadcast), use the private connection link in your booking email. The dashboard steps below are for the person who runs the station. You can skip to the BUTT settings once you have your connection details.

Before you spend half an hour trying different passwords, look at **Streamers/DJs** on the station dashboard. Here's a perfect example from the [AzuraCast public demo](https://azuracast.com/docs/live-demo/).

<figure class="studio-photo broadcast-ui">
  <a href="{{ '/assets/images/azuracast-demo-services.webp' | relative_url }}" target="_blank" rel="noopener noreferrer"><img src="{{ '/assets/images/azuracast-demo-services.webp' | relative_url }}" width="432" height="352" loading="lazy" decoding="async" alt="AzuraCast demo dashboard showing Streamers/DJs disabled, Icecast running and Liquidsoap running."></a>
  <figcaption>Two green lights and one very important red one. AutoDJ can keep the station on the air while live DJ connections are disabled.</figcaption>
</figure>

If you see **Disabled**, have the station operator enable streaming for DJs first. Once it's enabled, open **Streamer/DJ Accounts**. Give each guest their own login and share the connection details privately.

In BUTT, open **Settings → Main** and click **Add** under Server Settings. Here's how I match the fields to the **Icecast Clients** section of AzuraCast's **Connection Information** panel.

| BUTT field | What goes in it |
|---|---|
| Name | A local label such as Lounge24 Live |
| Type | Icecast |
| Address | The DJ server hostname provided by the station |
| Port | The external TLS port in your broadcast instructions |
| Icecast user | Your streamer username |
| Password | The password for that streamer account |
| Icecast mountpoint | The station's Mount Name, including the leading slash |
| SSL/TLS | Use the station's secure input and its matching TLS settings |

There are two addresses involved here. The listener URL is the one you send your friends. The DJ input is the one you put into BUTT. Pasting the whole public player URL into the address field is going to make for a very short set.

For a Lounge24 guest slot I use **Icecast with SSL/TLS on**, host `dj.aklein.studio`, port `8445` and mount `/`. The `8005` you may see in AzuraCast is the station’s internal input. Use the secure public port and the login issued for your slot. If your encoder reports a certificate error, stop and check the host and port before trying again.

Other stations can use a different mount. Copy it from the panel, including the slash. Use a TLS-enabled input for a remote connection or a trusted encrypted tunnel to the station. HTTPS on the public player only tells you about the listener side. Check with the station operator if all you have is a plain connection over the internet.

Save the profile and make sure it's selected. The [AzuraCast guide shows both windows side by side](https://azuracast.com/docs/user-guide/streaming-software/#broadcast-using-this-tool-butt). The example uses a local test address. Use the host and port your station gives you. The [BUTT manual](https://danielnoethen.de/butt/release/1.47.0/butt-1.47.0_manual.html) covers devices, recording and TLS in more detail.

## Taking over from AutoDJ

The **Play** button in BUTT connects the encoder to the station. Treat it like an on-air switch. For a rehearsal, use a test station or arrange a sound check first. A successful connection can put your input on the public stream immediately.

I want the first track ready, the right channel open, and the meters moving when I connect. A few bars of percussion are handy here. They give me something easy to recognize when I check the delayed feed.

1. Start the opening track and connect in BUTT. Check that the streaming timer is running.
2. Check the station dashboard for the connected DJ.
3. Open the [public Lounge24 player](https://www.aklein.studio/live) on a phone using cellular data. Tap **Play**, put on headphones and give the stream time to buffer. Listen for that opening track in both ears.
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

**Want to play a guest set on Lounge24?** [Send me a mix and tell me what you'd open with](https://www.aklein.studio/broadcast). Give me the first thirty seconds you'd want somebody on the other end of that phone to hear.
