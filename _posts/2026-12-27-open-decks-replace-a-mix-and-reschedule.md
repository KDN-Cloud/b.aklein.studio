---
layout: studio_post
toc: true
title: "Can I Send You a Different Mix? How One Guest Changed Open Decks"
date: 2026-12-27 09:00:00 -0800
last_modified_at: 2026-12-27 15:23:00 -0800
open_decks_flows: true
author: Tone
description: "Inside Lounge24 Radio’s Open Decks automation pipeline, from replacing a guest mix and moving a slot to AzuraCast playout, Discord and the thank-you email."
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

That one email turned into three changes to the Open Decks automation pipeline. You can **replace your recording**, **check whether your whole set fits** and **move the booking without sending the music all over again**.

Let’s put all three to work. Meet **DJ Final Final**, booked for Friday at 9 p.m. Las Vegas time. I gave our fictional DJ a full hour so we could get into a little extra trouble with the calendar. The emails and guest pages below use sample details.

Curious how the station knows which file to play? [Jump inside the automation pipeline](#inside-the-open-decks-automation-pipeline).

{% include open-decks-flow.html view="overview" %}

## Start by booking a slot

On the Open Decks form, pick a DJ set or podcast and choose live or prerecorded. Enter your preferred date, time and length. The form requires an airtime and shows what your choice works out to in Las Vegas. You can choose a set length from 30 minutes to four hours in 15-minute increments. The preferred time remains a request while we work out the booking. [Open Decks guest form](https://www.aklein.studio/broadcast#request-a-slot)

I get a private review email. When we agree on a time, Open Decks checks the full slot again and adds the show to **Tone Cal**, my station calendar. That’s where the public schedule and Discord get the confirmed time. Your confirmation email includes a calendar link and your private guest page.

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

**Herald**, the server that runs Lounge24, checks that the whole file arrived and that **AzuraCast**, the radio software, can play it for the booked time. I allow one second either way. The same rule applies to the first take and every replacement.

Once the new take passes, I get an email so I can listen to both versions. If I approve the replacement, it becomes the one Herald lines up for air. If I’ve put the show on hold, I still have to release it. Somewhere in Dropbox there can be two perfectly good mixes. Only one has a gig.

## 2. Find a slot that fits the whole set

A few days later, DJ Final Final needs Saturday instead. Go back to the **booking confirmation** for this one. Under the main button, live and prerecorded guests both get the same two calendar options.

Start with **View station calendar**. The shows on the [public schedule](https://www.aklein.studio/live#calendar) are already booked. Then choose **Request a date or time change**. Pick the date, hour, minute and AM or PM on your device. The guest page shows you what that works out to here in Las Vegas.

Say you’re in New York and pick Saturday at 11:30 p.m. That’s 8:30 p.m. in Vegas. The decks are free at 8:30, but somebody else has 9 to 9:30. Check just the start time and thirty minutes into your set I’ve got two DJs on one station. I’m all for a surprise back-to-back, but I’d like both DJs to know about it.

{% include open-decks-flow.html view="availability" %}

{% include guest-example.html view="conflict" %}

Open Decks checks the entire hour and leaves your own booking out of the way. You can slide your set fifteen minutes later without getting turned down because you’re already on the schedule.

Try scrolling through a few times in quick succession. Even if the answers come back out of order, only the one for the time you’re looking at counts.

You can keep editing right there. Try **12:30 a.m. Sunday in New York**. That’s **9:30 p.m. Saturday in Vegas**, right when the other show ends. If the next hour is free, **Send request** lights up. So far you haven’t sent me a single email.

## 3. Move the booking and take the music with you

Tap **Send request** and the service checks the hour again, then emails me the exact time you chose in my Open Decks inbox. The request comes with both the current window and the proposed window. I can open the booking with that new time already filled in, right down to the minute. Nobody has to copy a date from an email and remember that Sunday for you is still Saturday for me.

**Friday stays yours until I confirm Saturday.** A request doesn’t reserve the new time. If another show gets in first, the final availability check catches it and I can email you another invitation to pick a time. For a move, both start times need to be more than 30 minutes away. If a file’s still transferring, let it finish first.

{% include open-decks-flow.html view="move" %}

{% include guest-example.html view="confirmation" %}

Here’s the part I wanted as a guest. If I’ve already sent you an hour of music, please don’t make me upload it again because Saturday works better.

Your approved recording, set length and replay choice move with you. **Use the newest email** and update any copy you saved in your calendar app. Choose **View recording receipt** to check your mix at the new time.

Playing live? Herald sets up access for the new window. Choose **Get my broadcast login** in the new email, verify your code and save the login when you reveal it. [How live guest access works]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %})

## If the booking needs to be canceled

What if Saturday falls through, too? If we’re still looking for a time, I’d rather move your booking and keep the work you’ve already done. If we actually cancel, I can send you a confirmation in the same Lounge24 email design. It tells you **which slot came off the calendar** and **which link stopped working**. I can include a note or invite you to reply with a few dates and your time zone. That invitation leaves the old slot canceled. We still have to agree on a new one.

{% include guest-example.html view="cancellation" %}

The cancellation form starts out quiet. I have to choose to send that email. I left it quiet when I took my own test shows off the calendar. I’d already heard enough from me that morning.

## From your premiere to regular rotation

Back to our Saturday booking at 9:30 p.m. Las Vegas time. **Uploads close at 9 p.m.** At **9:20 p.m.**, the review window closes and Herald starts its final checks. It reads the latest calendar event, verifies the approved file against Dropbox, checks the duration in AzuraCast and looks for radio permission and any hold. If those checks pass, AzuraCast gets a one-track premiere playlist with a **one-minute start window** at 9:30. That window tells the station when to start the full mix.

Two things on my station are called **Prerecorded**. Naturally, I did this to make my life easier.

The Dropbox **folder** holds the files. The AzuraCast **playlist** holds the DJ mixes cleared for repeat plays. I turned off automatic playlist assignment for that folder. Next week’s guest can upload today and sleep soundly.

Once Herald verifies that your premiere played in full, your mix joins regular rotation right where it is in Dropbox. An interrupted set needs a review. A prerecorded podcast gets its scheduled airing and skips DJ rotation.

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

## Inside the Open Decks automation pipeline

Here’s the part I had to draw out. DJ Final Final has moved to Saturday. The approved MP3 still has Friday’s date in its filename. Which night does it play?

**Saturday.** I’m perfectly happy to let a DJ name a file. I draw the line at letting the filename program the station.

{% include open-decks-flow.html view="automation" %}

### How Friday becomes Saturday without booking the DJ twice

The form on **aklein.studio** sends the request to a Cloudflare Worker. The Worker verifies the Turnstile response and checks the submitted details. A Cloudflare Durable Object backed by SQLite coordinates calendar writes from Open Decks. That matters when I have two approvals open in two tabs. Yes, I included myself in the list of things that could go wrong.

For the move, the picker sends the new start time in UTC. The Worker looks up the original duration and asks Fastmail which events overlap that window with a [CalDAV time-range query](https://www.rfc-editor.org/rfc/rfc4791.html#section-9.9). It excludes the booking’s own calendar ID and checks again at approval. A green light in the picker can be ten minutes old by the time I finish listening to a track.

Now imagine I hit **Approve**, Fastmail saves Saturday and the connection drops before I get the reply. Did we move the show?

Before writing, the Worker saves the proposed change in the Durable Object. It updates the same calendar event using [`If-Match`](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1) with the event’s version tag, or **ETag**. If someone edited that event in Fastmail in the meantime, the stale write stops. If we lose the reply, the Worker reads the event back and compares it with the proposed change. The event keeps its ID, so we know exactly where to look.

### How I tell two identically sized MP3s apart

On **guest.aklein.studio**, the browser splits the recording into 8 MiB chunks for temporary storage in Cloudflare R2. Herald streams each take into Dropbox under its own filename and verifies the byte count and content hash. Two MP3s can weigh exactly the same and have completely different basslines.

AzuraCast has to index the file before Herald can compare its full duration and expected playing time with the booked slot. If the station still can’t supply a usable duration after 15 minutes, Herald flags it for me. When I approve a swap, the Worker checks the revision I reviewed and the fingerprints of both takes, then saves the new selection and radio permission together.

After airtime, Herald looks for a closed AzuraCast play-history entry matching **both the premiere playlist ID and the selected media ID**. It checks that the set started within the first two minutes and ran for the length of the file, allowing for crossfade and reporting delay. That’s the evidence that lets one DJ’s mix enter rotation while the other DJ’s mix waits in the same folder.

### Why the station runs on several clocks

On **Herald**, systemd timers start small Python jobs that talk to the booking service. For the station’s view of a file, schedule or broadcast, those jobs run PHP inside the AzuraCast container. Each timer counts from the end of its previous run, so these intervals are approximate.

**Every 90 seconds**, the delivery job asks which uploads need attention. While AzuraCast is still indexing a file, the guest can already have a receipt. I’m still waiting for the station to tell me what it can play.

**Every 45 seconds**, a separate job compares approved bookings with station access and upcoming premieres. A live DJ needs a login for the right window. A prerecorded guest needs a particular recording lined up for a particular time. A big file transfer can still be running while the station checks who’s due on the decks.

**Every five minutes**, the recording monitor checks for finished broadcasts. A live DJ gets five minutes to reconnect. The monitor and the grace period run on separate clocks. If I sign off just after the monitor runs, its next check can come a few seconds too early. I learned exactly how many seconds when I tried it myself.

### What I let the system retry

During my production checks, Herald got an HTTP error asking for the upload queue. The next poll succeeded **91 seconds later**. Asking “anything waiting?” twice is harmless. Sending a guest two thank-you emails because the first one *might* have gone through is a little harder to explain.

So the Worker saves a receipt just before handing the thank-you message body to Fastmail over SMTP. If the connection fails before that point, the job can try again. If the reply disappears after the handoff starts, the receipt stays **unconfirmed** for review. When Fastmail accepts the message, the receipt says **accepted**. Seeing it land in the guest’s inbox is a separate check.

One more question. Who tells me if the machine doing the checking stops checking?

**Aegis** picks up private notifications and marks them delivered once ntfy, my push notification service, accepts them. **GateKeeper** watches the station jobs from a separate host and reports persistent failures and recoveries. Herald can restart an enabled timer that unexpectedly stopped. It leaves a timer I deliberately disabled alone. Every so often I do mean to turn something off.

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
