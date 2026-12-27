---
layout: studio_post
toc: true
title: "Can I Send You a Different Mix? How One Guest Changed Open Decks"
date: 2026-12-27 09:00:00 -0800
last_modified_at: 2026-12-27 14:32:36 -0800
open_decks_flows: true
author: Tone
description: "A guest wanted to send a new mix. Here’s how I built replacement uploads, full-set calendar checks and booking changes for Lounge24 Radio."
image: /assets/images/studio-b-pioneer-dj.webp
tags:
  - open-decks
  - lounge24
  - guest-dj
  - azuracast
  - self-hosted-radio
  - cloudflare-workers
---

I’ll happily spend twenty minutes listening to a transition in a guest mix. I have about ninety seconds of patience for typing the same airtime into an email, a calendar and the station schedule. By the third tab I’m rereading my own message to make sure I said 9 p.m. Las Vegas time. You can do a lot of hand-editing in the name of saving yourself a little setup.

Then it dawned on me. Every DJ or podcast host who wanted a slot had to give me the same handful of details anyway. What if I asked for them once and let that same request carry the booking all the way through? I’d listen to the mix, talk to the guest and confirm the slot. The form could handle the handoffs to the calendar, the station, Discord and the guest’s inbox.

That was the idea behind [the first version of Open Decks]({% post_url 2026-12-26-building-lounge24-radio-pipeline %}) for [Lounge24 Radio](https://www.aklein.studio/live). It got me from a website submission to a real show. Then a guest asked the most reasonable question in the world. Could he send a different mix for the 30-minute slot he’d already booked?

Easy enough, right? I could tell AzuraCast exactly when to play his set. Changing which MP3 it would play sent me back to my notes. Of all people, I should’ve seen this coming. I’m a DJ. I know how much faith to put in a file called `final.wav`.

That one email turned into three improvements. Guests can send a replacement and check a proposed time against the full station schedule. I can move a confirmed booking with the approved recording still attached. Here’s where each decision happens, who gets which email, and how the station knows what to play. For the walkthrough, I made up a DJ called **DJ Final Final** and gave them a full hour on Friday at 9 p.m. Las Vegas time. We’ll need that extra half hour to get into trouble with the calendar. The emails and guest-page previews use sample details.

{% include open-decks-flow.html view="overview" %}

## Start by booking a slot

On the Open Decks form, pick a DJ set or podcast and choose live or prerecorded. Enter your preferred date, time and length. The form requires an airtime and shows what your choice works out to in Las Vegas. You can choose a set length from 30 minutes to four hours in 15-minute increments. The preferred time remains a request while we work out the booking. [Open Decks guest form](https://www.aklein.studio/broadcast#request-a-slot)

The Studio site hands the form to the Cloudflare Worker. It keeps the booking details private and sends me a review email through Fastmail. Once I confirm the slot, the Worker rechecks the full window and creates the event in **Tone Cal**, my station calendar in Fastmail. The public schedule and Discord read the confirmed calendar. Your own email has the date, an add-to-calendar option and access to the guest page.

{% include guest-example.html view="schedule" %}

For a prerecorded set, choose **Upload my mix**. For a live set, choose **Get my broadcast login**. The guest page sends a six-digit verification code to the address on your booking. The code expires after ten minutes or when booking access closes, whichever comes first. You can copy it from the email and paste it into the guest page. For a live slot, Herald provisions an AzuraCast login that works for your broadcast window. For a prerecorded slot, the code unlocks the upload.

You also choose whether to allow on-demand replay. Radio permission covers the broadcast. The replay choice is saved separately with the booking.

## 1. Send a new mix without losing the first one

If you’ve already uploaded your set, **reply to your confirmation and ask me for a replacement link**. I’ll send a separate invitation to the email address you booked with. You keep your slot.

{% include guest-example.html view="invite" %}

Choose **Upload replacement mix**, then **Send verification code**. Enter the six digits from the next email on the guest page, pick your file and confirm I can play it on the radio. The upload page accepts WAV, AIFF, FLAC and MP3 straight from your browser. A 60-minute booking calls for a 60-minute file. When the browser can read the audio metadata, it tells you about a mismatch before you upload.

{% include guest-example.html view="receipt" %}

That word *received* matters. **Your original stays selected until I approve the replacement.** If the upload quits at 98%, the new recording runs short or long, or we miss the review deadline, you’ve still got the first take. For a 9 p.m. set, finish uploading **before 8:30 p.m.** My review window closes at **8:50 p.m.** If you’d like me to listen to an hour of music, give me a little more than twenty minutes.

{% include open-decks-flow.html view="replacement" %}

The guest page runs on a Cloudflare Worker at **guest.aklein.studio**. Your browser splits the audio into 8 MiB pieces for temporary storage in Cloudflare R2. **Herald**, the server that runs Lounge24, streams the new take into Dropbox under its own filename. It verifies the byte count and content hash, then waits for **AzuraCast** to index that exact recording. Herald checks both the full file length and the time AzuraCast expects it to play, with **one second of leeway either way**. That applies to first takes and replacements. If the station still lacks a usable duration after 15 minutes, Herald flags the file for me to check.

Once the new file passes those checks, I get a review email in Open Decks. I can listen to the replacement and compare it with the original. When I approve it, the Worker checks the revision I reviewed and the fingerprints of both recordings. It saves the new selection and its radio permission together. If I’ve placed a hold on the recording, I release that separately. Herald’s scheduler follows the approved selection. Sorting a folder by “Date Modified” and hoping for the best was never going to work for a guy with three final mixes.

## 2. Find a slot that fits the whole set

A few days later, DJ Final Final needs Saturday instead. Go back to the **booking confirmation** for this one. Under the main button, live and prerecorded guests both get the same two calendar options.

Start with **View station calendar**. The shows on the [public schedule](https://www.aklein.studio/live#calendar) are already booked. Then choose **Request a date or time change**. Pick the date, hour, minute and AM or PM on your device. The guest page shows you what that works out to here in Las Vegas.

Say you’re in New York and pick Saturday at 11:30 p.m. That’s 8:30 p.m. in Vegas. The decks are free at 8:30, but somebody else has 9 to 9:30. Check just the start time and thirty minutes into your set I’ve got two DJs on one station. I’m all for a surprise back-to-back, but I’d like both DJs to know about it.

{% include open-decks-flow.html view="availability" %}

{% include guest-example.html view="conflict" %}

The picker converts your choice to UTC. The Worker looks up your booked duration and asks **Fastmail**, where I keep the station calendar, for every event that overlaps that hour. It uses a [CalDAV time-range query](https://www.rfc-editor.org/rfc/rfc4791.html#section-9.9) and leaves your own booking out of the results. That last detail means you can slide your set fifteen minutes later without getting turned down because you’re already on the schedule.

I also had to account for somebody scrolling through times faster than Fastmail can answer. If you change the hour while a check is running, the picker ignores the old answer. A green light for 9:30 can’t accidentally clear 8:30.

You can keep editing right there. Try **12:30 a.m. Sunday in New York**. That’s **9:30 p.m. Saturday in Vegas**, right when the other show ends. If the next hour is free, **Send request** lights up. So far you haven’t sent me a single email.

## 3. Move the booking and take the music with you

Tap **Send request** and the service checks the hour again, then emails me the exact time you chose in my Open Decks inbox. The request comes with both the current window and the proposed window. I can open the booking with that new time already filled in, right down to the minute. Nobody has to copy a date from an email and remember that Sunday for you is still Saturday for me.

**Friday stays yours until I confirm Saturday.** A request doesn’t reserve the new time. If another show gets in first, the final availability check catches it and I can email you another invitation to pick a time. For a move, both start times need to be more than 30 minutes away. If a file’s still transferring, let it finish first.

{% include open-decks-flow.html view="move" %}

{% include guest-example.html view="confirmation" %}

I wanted to be able to unplug the network at the worst possible moment and still know which night you’re playing. Before it edits the calendar, the Worker saves the proposed move in a Cloudflare Durable Object. That gives the booking a record of what we were trying to do, even if the Worker restarts.

Fastmail gives each version of the event a tag called an **ETag**. The Worker sends that tag back in an [If-Match header](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1) when it updates the same event. If the event has changed since we read it, the edit stops. If Fastmail saves Saturday and the reply gets lost on the way back, the Worker reads the event again to find out which time stuck. That’s a much nicer problem to solve than figuring out how I booked you twice.

The event keeps its ID and gets a new revision number. Your approved recording, set length and replay choice travel with the booking. **Use the newest email** and update any copy you saved in your calendar app. If you’ve already sent a recording, use **View recording receipt** to check it at the new time. If you’re playing live, Herald sets up access for your new broadcast window. Choose **Get my broadcast login** in the new email, verify your code and save the login when you reveal it. [How live guest access works]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %})

## If the booking needs to be canceled

What if Saturday falls through, too? If we’re still looking for a time, I’d rather move your booking and keep the work you’ve already done. If we actually cancel, I can send you a confirmation in the same Lounge24 email design. It tells you **which slot came off the calendar** and **which link stopped working**. I can include a note or invite you to reply with a few dates and your time zone. That invitation leaves the old slot canceled. We still have to agree on a new one.

{% include guest-example.html view="cancellation" %}

The cancellation form starts out quiet. I have to choose to send that email. I left it quiet when I took my own test shows off the calendar. I’d already heard enough from me that morning.

## From your premiere to regular rotation

Back to our Saturday booking at 9:30 p.m. Las Vegas time. **Uploads close at 9 p.m.** At **9:20 p.m.**, the review window closes and Herald starts its final checks. It reads the latest calendar event, verifies the approved file against Dropbox, checks the duration in AzuraCast and looks for radio permission and any hold. If those checks pass, AzuraCast gets a one-track premiere playlist with a **one-minute start window** at 9:30. That window tells the station when to start the full mix.

There are two things called **Prerecorded**. The Dropbox folder holds the files. The AzuraCast playlist lists the DJ mixes eligible for repeat plays. I leave folder-based playlist assignment off, so next week’s mix can sit in the same Dropbox folder and wait for its own slot. Herald waits for a closed play-history entry with the premiere playlist ID and the selected recording’s media ID. It checks that playback started in the first two minutes and ran the length of the file, with a small allowance for crossfade and reporting delay. A verified prerecorded DJ set joins regular rotation **at its existing Dropbox path**. An interrupted set needs a review. A prerecorded podcast gets its scheduled airing and skips DJ rotation.

After a verified broadcast, the guest gets a thank-you with the airtime in Las Vegas. Later spins use that same mix without generating another thank-you. For a live set, Herald waits for AutoDJ to come back and for five minutes to pass after the guest signs off. That gives the DJ a chance to reconnect after a short dropout. If they do, the five minutes start over at the next sign-off. Herald checks about every five minutes, so the thank-you usually goes out five to ten minutes after the final disconnect.

{% include open-decks-flow.html view="after" %}

{% include guest-example.html view="thanks" %}

With **Radio only**, you might catch the mix again when Lounge24 plays it. The on-demand player requires your separate opt-in and a recording that passes the post-airplay checks. An eligible DJ mix appears with your name, genre, date and running time beside a little black record with a green L24 label. An opted-in podcast has a separate review before it appears on the selected show’s feed. [Guest Mix Archive](https://www.aklein.studio/guest-mixes)

## How the two Lounge24 Discord bots fit in

Once I confirm a slot, I want listeners to know when to tune in and where to talk. Those are two different jobs. Otherwise the bot that tells everybody “show starts in thirty” is also the bot that has to decide which bassline jokes belong on my website. I gave each job its own app.

{% include open-decks-flow.html view="discord" %}

### The form starts on the staff side

A request starts at aklein.studio. The Open Decks Worker sends the review email and queues a short staff notice. An authenticated poll from **Aegis**, my notification relay, also triggers the Worker to deliver a redacted update through a Discord webhook to the private Open Decks staff channel. I can see that a request came in and use the short reference to find it in Fastmail. I still approve it through the booking review. The moment I confirm the slot, Tone Cal becomes the handoff to the public site and the Events bot.

### Lounge24 Events gets the word out

A Cloudflare Worker checks the public Tone Cal feed and AzuraCast once a minute. A confirmed slot can get a **Confirmed on Lounge24** card in **#events-and-open-decks**, a Discord event with an **Interested** button and a reminder in the last 30 minutes. Discord displays the time in each listener’s time zone. The event links back to Studio Live. A recording swap keeps the calendar slot, so the RSVP stays put. A confirmed move changes the same calendar event and the bot reconciles the Discord listing. If I cancel a future show, the bot gives the calendar five minutes to settle before removing the tracked posts and its RSVP event.

The calendar tells the bot what’s booked. AzuraCast tells it what’s playing. The bot waits for the live encoder or the matching prerecorded premiere to start before sending **Listen live**, and keeps a receipt so the next poll can’t announce the same show again. I like an entrance. One is plenty. The calendar and public cards carry the show name, airtime and listening links. Guest email, verification and upload links stay in the private booking service.

### Lounge24 On-air Chat lets listeners choose what to share

Listeners talk in **#live-radio** on Discord. Anyone who wants a line to appear on [Studio Live’s On-air Chat](https://www.aklein.studio/live#on-air-chat) starts that message with **@Lounge24 On-air Chat**. The `/on-air-chat` command gives the instructions in a private reply.

A separate Cloudflare Worker reads the opt-in messages from that channel. The website shows the shared text and time. Discord usernames, attachments and embeds stay in Discord. Remove the mention or delete the message and the line drops out on a later refresh. Guests and listeners can follow along on the site and jump into Discord whenever they want to join the conversation.

## Keep a recovery copy and clear out test files

During replacement review I keep both takes in Dropbox. After I’ve approved the new mix and checked that nothing else is using the first one, I can move that first take into **Open Decks Archive → Replaced Originals**, filed by show date. The archive sits beside `stations` in Dropbox, outside the folders AzuraCast indexes. I can decide whether to keep that copy after the show. The approved file stays where Herald expects it to be.

Every morning Herald lists unused test recordings after checking booking references, playlists, requests, the queue and play history. A file name can suggest that a mix is a test. I still have to confirm the test booking and choose the exact file to archive. Herald checks the file and its references again before moving it into **Test Recordings**. The morning job produces a report. I trust my automation. I’ve also met the guy who wrote it.

## I booked the most difficult guest I could find

Me.

I put my own studio Gmail address in the guest field, published a temporary booking on the real Lounge24 calendar and went back to Gmail to see what actually landed. I clicked the links in those emails and entered the verification codes just like a guest would. I’m using `dj.final.final@example.com` here to keep the real address private.

For that first round I made two different one-minute test recordings with **exactly the same file size**. If I’d accidentally taught the station to identify a mix by its size, this was going to be a very short test.

1. **Replacement audio.** I sent the invitation, went through email verification and uploaded the second recording. After delivery I checked which recording the station would use. Still the first one. I approved the replacement and checked again. This time it was the second.
2. **Calendar conflicts.** I picked a slot somebody already had, then tried one that overlapped by fifteen minutes. The picker stopped both. A start time right at the end of the other show passed. I also checked that the entire warning was readable on a 320-pixel-wide screen.
3. **The move.** I requested a different open day and confirmed it. The public listing moved once, the updated confirmation arrived in Gmail and the approved replacement was still attached to the booking.

I canceled the test before airtime, checked that the public listing disappeared and made sure the old review link had closed. I tested playout separately in an offline copy of the station software. As tempting as it was to premiere sixty seconds of test tone on a station run by a guy named Tone, I spared you.

For the rotation test, I put three files in the same folder. One DJ had an original and an approved replacement. The other DJ had a set booked for later. After the first simulated premiere, the rotation playlist contained exactly one file, the approved replacement. I then tried giving the second DJ a play-history entry from the wrong playlist. The second mix joined rotation only after its own premiere playlist showed a complete play of that exact recording.

Those little test files caught something else. I’d checked whether an upload ran **over** its slot. A one-minute WAV fit inside an hour just fine. All I had to do was figure out what to play for the other fifty-nine minutes.

For a separate one-minute thank-you rehearsal, I fed the station monitor a completed play of a silent test file. I replayed that same report and checked that the booking service generated exactly one branded email. The rehearsal used simulated station history, calendar and mail transport. I sent myself a labeled copy through Fastmail and confirmed it arrived in Gmail.

Then I went live on Lounge24 with a minute of original music, signed off and let AutoDJ take over. Five minutes later I was refreshing Gmail, wondering who built this thing.

Oh, right.

Herald had checked **31 seconds too early**. On its next pass, nine minutes and forty seconds after I signed off, the mail server accepted the thank-you. I opened it in Gmail. I saw my guest name, my actual sign-off time in Las Vegas and the Open Decks link, all in the Lounge24 design. No attachment. No manual send. Apparently the one part of this process I still do by hand is refreshing my inbox.

I tested all fifteen slot lengths from 30 minutes to four hours in the offline station. Exact matches and files one second either way passed. Files outside that tolerance stayed out of the schedule. The short WAV I used in the first round would get stopped today.

## What I learned

- **Keep the last good take.** Getting a file into Dropbox, finding it in AzuraCast and choosing it for air are three separate things. A guest deserves to know which one just happened.
- **Check both ends of the clock.** A short recording can leave as much of a mess as a long one. I check the file and the playing time.
- **Give a cancellation a receipt.** If you’ve made plans around a show, you shouldn’t have to refresh a calendar to figure out whether it’s still happening.
- **Book the last minute, too.** The easiest conflict to miss is the one that starts halfway through somebody’s set.
- **Read the calendar before you try again.** Losing a reply can mean the booking already moved. A second write is a lousy way to find out.
- **Sit on the other side of your own inbox.** I knew where every link went. Then I opened the emails as a guest and realized how much I was expecting somebody else to know.

To the guest who asked about sending another mix, thank you. Your email sent me back through the whole booking with a better question. What happens when someone changes their mind after we’ve done all the work? Now I can spend those twenty minutes listening to your transition. And I hope you kept the first take. Sometimes you go back and realize you liked that blend better the first time.

[Book a set on Open Decks](https://www.aklein.studio/broadcast#request-a-slot). Keep that confirmation email handy.
