---
layout: studio_post
toc: true
title: "What It Took to Get a Guest Mix on Lounge24 Radio"
date: 2026-12-26 13:00:00 -0800
last_modified_at: 2026-12-26 18:45:00 -0800
author: Tone
description: "How I built Lounge24 Radio’s Las Vegas guest workflow for live DJ sets, prerecorded mixes and podcasts, from the first request to AzuraCast airplay."
image: /assets/images/studio-b-pioneer-dj.webp
tags:
  - lounge24
  - azuracast
  - open-decks
  - self-hosted-radio
  - live-dj
  - dj-workflow
  - las-vegas
---

When I’ve got a mix I’m happy with, I want to get it out of the studio and into somebody’s ears. I don’t want to spend the next three days figuring out which link to send and whether “nine” means my time or theirs. Building [Lounge24 Radio](https://www.aklein.studio/live) made me think about how many little decisions I could take off a guest’s plate.

I’d already worked out [how to get a set from my booth to AzuraCast]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %}). Opening the station up to other DJs and producers gave me a different problem. I knew what to do when I was standing at the mixer in Studio-B. A guest coming to the site for the first time had to be able to work it out from the page in front of them.

## One time everyone can work from

On [Open Decks](https://www.aklein.studio/broadcast), a guest tells me what they want to play, how long it runs and whether they’re going live or sending a recording. I still review the request. Once I approve a time, that booking drives the confirmation email and the public schedule. The Lounge24 Events bot uses the schedule to post the Discord RSVP and send a reminder about half an hour before air. The audio itself comes through AzuraCast, so listeners can use the same radio player they always do. Las Vegas is the station’s clock, so I can see how a slot fits the evening here while the guest sees it in their own calendar.

I wanted the confirmation email to answer the question I’d have as a guest. What do I do next? For a live set, I send a private link where the guest can verify their email and get the connection details for that slot. For a prerecorded mix or podcast, they use a private browser upload link. Delivery puts a copy in the station’s Dropbox, and I can check the recording’s status from my staff email.

## A recording has to make it all the way to air

A booking on the calendar and a mix in Dropbox are two different milestones. I spent a fair bit of time on the space between them. The delivery job checks that the file arriving in Dropbox matches the upload. AzuraCast has to see that same recording in its library and know it fits the slot. Near showtime, the scheduler checks the confirmed booking and recording readiness again. A recording that’s ready for air gets a one-time play at the booked time. I can hold it for review if I hear something that needs attention, and AutoDJ can keep playing if the recording misses its window.

I ran through those steps with test recordings to see what happens if a file is late or a slot changes. Once a prerecorded DJ set has aired in full, it can go into the regular rotation under the guest’s airplay permission. The guest makes a separate choice about putting the mix in the on-demand archive. A prerecorded podcast airs once, and if the guest wants it published, I review it before it goes into the podcast feed.

## What a listener gets out of it

If you’re listening while you cook or working through a late shift, you can leave Lounge24 playing. AutoDJ keeps the stream going between shows. When a guest comes on, you hear the set on the same stream. You can look up the next slot, stick around for it or come back when it starts. The [station player](https://radio.aklein.studio/public/lounge24_radio) also has a **Join Discord** link under the controls. It opens in a new tab so you can leave the radio going.

Deep house is still what I reach for first. I’m just as curious what somebody else will do with half an hour on the station, whether they bring garage records, jungle or something I haven’t heard before. Getting the handoffs right gives me more time to listen to what comes in.

If you have a set in mind, [request a guest slot](https://www.aklein.studio/broadcast). If you’re curious about what’s been on the station lately, I wrote separately about [keeping a listening history with ListenBrainz]({% post_url 2026-12-26-lounge24-radio-listenbrainz %}).
