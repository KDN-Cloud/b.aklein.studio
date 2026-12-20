---
layout: studio_post
toc: true
title: "Rekordbox Stems MIDI Mapping for DDJ-FLX4 and AKAI LPD8 MK2"
date: 2023-07-04
last_modified_at: 2026-12-19 21:15:00 -0800
author: Anthony Klein
description: "Download my DDJ-FLX4 and AKAI LPD8 MK2 MIDI mappings for Rekordbox Stems, import the CSV files and check the drums, instrumental and vocal controls."
tags:
  - rekordbox
  - rekordbox-stems
  - midi
  - midi-mapping
  - pioneer
  - ddj-flx4
  - akai
  - lpd8
  - stems
  - track-separation
  - dj
  - dj-controller
  - pad-controller
  - performance
  - controllerism
  - dj-workflow
---

I wanted to pull a vocal out of a blend without reaching for the mouse. These are the two MIDI mappings I put together for Rekordbox Track Separation, also called Stems. Each file maps three controls per deck for drums, instrumental and vocals.

## Download the MIDI mappings

Pick the file for the controller you're actually mapping. Export a copy of your current mapping first so you can get back to it.

<div class="post-actions">
  <a class="studio-button" href="{{ '/attachments/rekordbox/midi-mappings/DDJ-FLX4.csv' | relative_url }}" download>DDJ-FLX4 CSV ↓</a>
  <a class="studio-button" href="{{ '/attachments/rekordbox/midi-mappings/LPD8%20mk2.csv' | relative_url }}" download>AKAI LPD8 MK2 CSV ↓</a>
</div>

## Enable Track Separation or Stems

The original files are from 2023. In [Rekordbox 6](https://rekordbox.com/en/support/faq/trackseperation-6/), open **Preferences → Extensions → Track Separation** and enable the function.

In [Rekordbox 7](https://rekordbox.com/en/support/faq/stems-7/), look under **Preferences → Extensions → STEMS**. If there's a choice of stem modes, select **3 Stems** to match these files. They don't have a separate bass control. I haven't verified these CSVs on every release, so check the assignments before a gig.

![Track Separation preferences in Rekordbox 6](https://cdn.rekordbox.com/files/20230314163937/trackseparation_en.png)

## Import the CSV in Performance mode

1. Connect the controller, switch to **Performance** mode and open **MIDI**. Check [Hardware Unlock](https://rekordbox.com/en/support/hardware-unlock/) or your plan if MIDI controls are unavailable.
2. Select the right device in the MIDI window. Check this twice if you have both the FLX4 and the LPD8 plugged in.
3. Choose **Import** and open the downloaded CSV for that device.
4. On the Deck tab, check for **Active Part Drums**, **Active Part Inst** and **Active Part Vocal**. Try them on both decks.

![Selecting the controller and importing the MIDI mapping]({{ '/attachments/rekordbox/rekordbox_midi_mappings.gif' | relative_url }})

## Check the pads before a set

Start with a track where you can clearly hear the kick and the vocal. Toggle the drums, bring them back, then try the vocal. If the wrong deck changes, check the deck assignments. If nothing changes, check the selected device and the MIDI notes your pads send. The LPD8 can send different notes depending on the program you've loaded.

For a quick practice blend, let the outgoing vocal run over the incoming drums and bring back the full track a phrase later. If you want to hear the kind of music I play, start with my [Deep House Jazz Cafe mix](https://www.aklein.studio/mixes/2023-08-24-tone-deep-house-jazz-cafe-mix).
