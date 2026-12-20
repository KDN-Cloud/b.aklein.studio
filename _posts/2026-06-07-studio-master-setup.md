---
layout: studio_post
toc: true
title: "Studio Master — Production Desk and DJ Booth Integration"
date: 2026-06-07
last_modified_at: 2026-12-19 21:40:32 -0800
author: Tone
description: "Follow my DJM-A9 MASTER 1 feed through LINE 15/16 on the Yamaha MG16X to the AudioFuse 16Rig, and see how I sample the booth mix on the SP-404."
tags:
  - studio
  - gear
  - ableton
  - pioneer
  - cdj-3000
  - djm-a9
  - yamaha
  - mg16x
  - arturia
  - audiofuse
  - roland
  - tr-8s
  - sp-404
  - push-3
  - microfreak
  - krk
  - workflow
  - home-studio
  - signal-routing
  - dj-booth
  - studio-monitoring
  - hybrid-studio
  - production-workflow
  - dj-workflow
---

After years of adding gear to the booth and the production desk, I finally sat down and traced the signal chain. It's easy to get comfortable with a setup until you need to find out why one side of a recording is quieter than the other.

**December update.** I traced the cables in [Studio-B]({% post_url 2026-12-19-studio-b-home-dj-setup %}). I'd written the channel numbers down from the plan. The cables tell a different story. The DJM-A9's **MASTER 1** outputs feed the Yamaha MG16X on **LINE 15/16**. Here's how that gets a set into the iMac.

## Power-On Sequence

I start with the monitor levels down. The speakers come on last and go off first.

1. Boot the iMac and turn on the Arturia AudioFuse 16Rig.
2. Power up the MicroFreak, TR-8S, Push 3 and SP-404 MKII.
3. Turn on the CDJ-3000s, then the DJM-A9 and Yamaha MG16X.
4. Turn on the KRK sub and monitors, then bring the listening level up slowly.

## System Architecture

Two CDJ-3000s feed the DJM-A9. I can turn up the white KRKs in the booth without touching the level going to the desk. The Yamaha's **STEREO OUT L/R** feeds **inputs 1/2** on the AudioFuse 16Rig. The interface connects directly to a USB-C port on the iMac. At the desk I listen on the black KRKs and the sub.

### Signal Routing

| Source | Yamaha MG16X | What I use it for |
|---|---|---|
| DJM-A9 MASTER 1 L/R | Stereo LINE 15/16 | Bring the decks into the studio mix |
| Arturia MicroFreak | 9/10, L/MONO | Synth lines and sequences |
| Roland TR-8S MIX OUT L/R | 13/14 | Drums |
| SP-404 MKII LINE OUT L/R | Separate pair of line inputs for playback | Play samples back into the mix |
| Ableton Push 3 | 5 and 6 in standalone mode | Standalone playback |

One detail worth getting right on the MicroFreak is the [balanced mono line output](https://downloads.arturia.net/products/microfreak/manual/microfreak_Manual_5_0_1_EN.pdf#page=24). One cable into L/MONO is enough. Splitting the balanced signal into left and right can make the synth disappear when you sum the mix to mono.

## SP-404 Sampling Loop

I patch AUX 1 OUT on the Yamaha into the left line input on the SP-404 and AUX 2 OUT into the right. I keep both sends turned down on the sampler's own return. Otherwise I can end up feeding the sample right back into itself.

Here's the catch with two cables. The [MG16X mixes the left and right sides together before each AUX send](https://data.yamaha.com/files/download/other_assets/8/1506928/mg16x_en_om_a0.pdf#page=18). Turning up AUX 1 and AUX 2 on 15/16 sends the same mono blend to both inputs. That's handy for grabbing a drum loop. If I want to keep a delay bouncing from one speaker to the other, I record the Yamaha's stereo output through the AudioFuse.

## DJM-A9 Integration

**Through the Yamaha.** I run MASTER 1 left into the L input of LINE 15/16 and right into R. With the channel assigned to ST, the decks and anything else I've routed to that bus reach the AudioFuse together.

**Over USB.** The A9 also connects directly to the iMac. If I only want the decks, I can pick the DJM-A9 as my audio device and select its mix output. A drum machine plugged into the Yamaha won't be in that recording.

The CDJs use Pro DJ Link over Ethernet to share tracks. That's a separate connection from the audio going to the Yamaha.

## Ableton Live Configuration

- I select the AudioFuse 16Rig and enable stereo input 1/2 for the Yamaha mix.
- I start at 128 or 256 samples for recording and go up to 512 or 1024 for mixing if I need the extra headroom on the Mac.
- In Live, Track carries MIDI notes, Sync handles clock and Remote enables mapped controls. I only want one device setting the tempo.

## DJ to Live Production Transition

1. Play a section I know well and check both sides of LINE 15/16 on the Yamaha and inputs 1/2 on the AudioFuse.
2. To grab a loop, bring up the AUX sends on 15/16 and check the SP-404 input level.
3. Finish sampling and turn down the sends. Start the loop on the sampler's return, then fade the booth mix down on 15/16.
4. Open the Ableton template, check the input pair and listen back to a few bars before recording the rest.

## Maintenance Notes

The left side of this feed occasionally drops in level. A slight adjustment at the Yamaha input brings it back. The cable and the jack are both still suspects. My next check is to try a known-good cable in that same input, with the monitors down while I repatch.

For the next step in this signal chain, here's [how I broadcast the stereo mix with BUTT and AzuraCast]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %}).
