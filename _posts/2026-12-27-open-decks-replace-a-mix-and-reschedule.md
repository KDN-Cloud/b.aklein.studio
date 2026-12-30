---
layout: studio_post
toc: true
title: "Can I Send You a Different Mix? How One Guest Changed Open Decks"
date: 2026-12-27 09:00:00 -0800
last_modified_at: 2026-12-30 08:59:00 -0800
open_decks_flows: true
author: Tone
description: "How to replace a guest mix or reschedule a set on Lounge24 Radio, plus how Open Decks handles bookings and keeps audio moving in AzuraCast."
image: /assets/images/studio-b-pioneer-dj.webp
tags:
  - open-decks
  - lounge24
  - guest-dj
  - azuracast
  - self-hosted-radio
  - cloudflare-workers
---

I’ll happily spend twenty minutes listening to a transition in a guest mix. I have about ninety seconds of patience for typing the same airtime into an email, a calendar and the station schedule. By the third tab I’m rereading my own message to make sure I said 9 p.m. *Las Vegas time*.

Then it dawned on me. Every DJ or podcast host who wanted a slot had to give me the same handful of details anyway. What if I asked for them once and let that same request carry the booking all the way through? I’d listen to the mix, talk to the guest and confirm the slot. The form could handle the handoffs to the calendar, the station, Discord and the guest’s inbox.

That was the idea behind [the first version of Open Decks]({% post_url 2026-12-26-building-lounge24-radio-pipeline %}) for [Lounge24 Radio](https://www.aklein.studio/live). It got me from a website submission to a real show. Then a guest asked the most reasonable question in the world. Could he send a different mix for the 30-minute slot he’d already booked?

Easy enough, right? I could tell AzuraCast exactly when to play his set. Changing which MP3 it would play sent me back to my notes. Of all people, I should’ve seen this coming. I’m a DJ. I know how much faith to put in a file called `final.wav`.

That one email turned into three changes to the Open Decks automation pipeline. You can **replace your recording**, **check whether your whole set fits** and **move the booking without sending the music all over again**.

Let’s put all three to work. Meet **DJ Final Final**, booked for Friday at 9 p.m. Las Vegas time. I gave our fictional DJ a full hour so we could get into a little extra trouble with the calendar. The emails and guest pages below use sample details.

New to Lounge24? [Start with a guest slot](#start-by-booking-a-slot). Already booked? [Find the right link in your email](#which-link-do-i-need). Curious how the station knows which file to play? [Jump inside the automation pipeline](#inside-the-open-decks-automation-pipeline).

{% include open-decks-flow.html view="overview" %}

## Start by booking a slot

If you just want me to hear a demo, [send me a mix](https://www.aklein.studio/broadcast#submit-a-mix). A link, your DJ name, genre and running time will do. I listen and reply personally.

If you have a particular night in mind, choose [Request a Slot](https://www.aklein.studio/broadcast#request-a-slot). Pick a DJ set or podcast, live or prerecorded. For a recording, enter the hours, minutes and seconds shown in your player. Live sets use 15-minute steps. Both run from 30 minutes to four hours. Enter your preferred time and you’ll see what it works out to here in Las Vegas.

You also choose whether to allow on-demand replay. Radio permission covers the broadcast. I save your replay choice separately with the booking.

There’s one question on the form I ask out of pure curiosity. **How did you first hear about Lounge24?** Maybe another DJ sent you here, or you came looking for a [Rekordbox mapping]({% post_url 2023-07-04-midi-mappings %}) and stuck around for the music. I’d love to know. You can skip it. If you answer, I’ll see it in the private request email. It stays off the calendar and out of Discord.

When we agree on a time, Open Decks checks the full slot again and adds the show to **Tone Cal**, my station calendar. That’s where the public schedule and Discord get the confirmed time. Your confirmation email includes a calendar link and your private guest page.

{% include guest-example.html view="schedule" %}

### Stepping away from the form

I usually remember to check my calendar about two seconds before I hit **Send request**. Go ahead and switch apps. Coming back to the tab won’t send anything.

Open Decks checks your browser when you send. If the check gets stuck, choose **Email me a code**. Enter the six digits in the same tab within ten minutes, then tap **Send request**. Your details stay put.

Prefer to contact me directly? Choose **Send request manually by email**. You can **Open mail app** or **Copy request**. Give the draft a once-over and hit Send. We’ll work out a time by email.

## Which link do I need?

**Keep your latest confirmation email.** [guest.aklein.studio](https://guest.aklein.studio/) on its own opens the public form. The full link in your email takes you to your booking.

- **Playing live?** Choose **Get my broadcast login**. Opening the page won’t use up your one reveal. When you’re ready, select **Reveal login** and save the details securely.
- **Sending a recording?** Choose **Upload my mix** or **Upload my episode**. You won’t need a Dropbox account or a broadcast login.
- **Moving the show?** Choose **Request a date or time change**. Your current slot stays booked while you look.

For the login and upload, the guest page sends a six-digit code to the address on the booking. Copy the digits from your latest email, tap **Paste code** on the guest page, then **Verify code**. The code expires in ten minutes or when booking access closes, whichever comes first.

Keep that email private. If you want to get your friends on the dance floor, send them [the public schedule](https://www.aklein.studio/live#calendar).

## 1. Send a new mix without losing the first one

If you’ve already uploaded your set, **reply to your confirmation and ask me for a replacement link**. I’ll send a separate invitation to the email address you booked with. You keep your slot.

{% include guest-example.html view="invite" %}

Choose **Upload replacement mix**, then **Send verification code**. Enter the six digits from the next email on the guest page, pick your file and confirm I can play it on the radio. The upload page accepts WAV, AIFF, FLAC and MP3 straight from your browser. Send the full recording at least 30 minutes before airtime. I’ll review how it fits before switching takes.

{% include guest-example.html view="receipt" %}

**You choose which take you want on the air.** Say you’ve redone the last transition and you’d much rather we play that version. I get it. I’ve bounced an entire set again for less.

*Received* means the upload made it here. **Your original stays lined up until I confirm the switch.** That way a transfer that quits at 98% can’t leave us with an empty slot. If you’d rather skip the show than air the first take, let me know right away so we can put it on hold while there’s still time.

For a 9 p.m. set, finish the upload **before 8:30 p.m.** I have until **8:50 p.m.** to confirm the switch or put the show on hold. Earlier helps. Ever tried listening to an hour of house in twenty minutes? It gets a little fast for me.

{% include open-decks-flow.html view="replacement" %}

**Herald**, the server that runs Lounge24, checks that the whole file arrived. **AzuraCast**, the radio software, measures how long it’ll play. A mix that finishes up to two minutes early can hand back to AutoDJ. If your first upload runs long, Open Decks checks for room to extend your slot. [Here’s how the timing works]({% post_url 2026-12-30-let-the-last-record-play-open-decks %}#what-if-you-already-booked-the-hour).

Once those checks pass, an email takes me to a private page where I can play both versions. I listen back to make sure I’ve got the take you asked for, then confirm the switch. Herald lines up your new mix for airtime. If we’ve put the show on hold, I also have to lift that hold before the cutoff.

Somewhere in Dropbox there can be two perfectly good mixes. Only one has a gig.

## 2. Find a slot that fits the whole set

A few days later, DJ Final Final needs Saturday instead. Go back to the **booking confirmation** for this one. Under the main button, live and prerecorded guests both get the same two calendar options.

Start with **View station calendar**. The shows on the [public schedule](https://www.aklein.studio/live#calendar) are already booked. Then choose **Request a date or time change**. Pick the date, hour, minute and AM or PM on your device. The guest page shows you what that works out to here in Las Vegas.

Say you’re in New York and pick Saturday at 11:30 p.m. That’s 8:30 p.m. in Vegas. The decks are free at 8:30, but somebody else has 9 to 9:30. Check just the start time and thirty minutes into your set I’ve got two DJs on one station. I’m all for a surprise back-to-back, but I’d like both DJs to know about it.

{% include open-decks-flow.html view="availability" %}

{% include guest-example.html view="conflict" %}

Open Decks checks the whole hour and leaves your own booking out of the way. You can slide your set fifteen minutes later without bumping into yourself.

Try scrolling through a few times in quick succession. Even if the answers come back out of order, only the one for the time you’re looking at counts.

You can keep editing right there. Try **12:30 a.m. Sunday in New York**. That’s **9:30 p.m. Saturday in Vegas**, right when the other show ends. If the next hour is free, **Send request** lights up. So far you haven’t sent me a single email.

## 3. Move the booking and take the music with you

Tap **Send request** and the service checks the hour again, then emails me the exact time you chose in my Open Decks inbox. The request comes with both the current window and the proposed window. I can open the booking with that new time already filled in, right down to the minute. Nobody has to copy a date from an email and remember that Sunday for you is still Saturday for me.

**Friday stays yours until we’ve confirmed Saturday.** The new time is a request. If another show gets there first, we’ll find another time together. To move a booking, both start times need to be more than 30 minutes away. If a file’s still transferring, let it finish first.

{% include open-decks-flow.html view="move" %}

{% include guest-example.html view="confirmation" %}

Here’s the part I wanted as a guest. If I’ve already sent you an hour of music, please don’t make me upload it again because Saturday works better.

Your chosen recording, set length and replay choice move with you. **Use the newest email.** Choose **View recording receipt** to check your mix at the new time.

### Why Friday might still be on your phone

**Add to calendar** on the Live page saves a one-time `.ics` file. If you saved Friday and we move the show to Saturday, remove the old entry and save the updated one. Otherwise your phone may remind you to play a set while you’re out buying groceries.

Want to follow the whole station? Choose **Subscribe to calendar** on [Studio Live](https://www.aklein.studio/live#calendar). Your calendar app decides when to refresh. If the two disagree, check the latest confirmation email.

Playing live? Herald sets up access for the new window. Choose **Get my broadcast login** in the new email, verify your code and save the login when you reveal it. [How live guest access works]({% post_url 2026-12-19-broadcast-live-dj-sets-azuracast-butt %})

## If the booking needs to be canceled

What if Saturday falls through, too? Let’s see if we can move the show and keep the work you’ve already done. If we decide to cancel, I can send a Lounge24 confirmation that spells out **which slot came off the calendar** and **which link stopped working**. We can pick the conversation up in that same email. Send a few dates and your time zone, and we’ll work out a fresh booking.

{% include guest-example.html view="cancellation" %}

I can keep the email off when I’m clearing out my own test bookings. I used that option one morning when I’d already heard enough from me. For a guest, I can choose to send the confirmation before I finish canceling.

## From your premiere to regular rotation

Back to our Saturday booking at 9:30 p.m. Las Vegas time. **Uploads close at 9 p.m.** At **9:20 p.m.**, the review window closes and Herald starts its final checks. It reads the latest calendar event, verifies the selected file against Dropbox, checks the duration in AzuraCast and looks for radio permission and any hold. If those checks pass, AzuraCast gets a one-track premiere playlist with a **one-minute start window** at 9:30. That window tells the station when to start the full mix.

Two things on my station are called **Prerecorded**. Naturally, I did this to make my life easier.

The Dropbox **folder** holds the files. The AzuraCast **playlist** holds the DJ mixes cleared for repeat plays. I turned off automatic playlist assignment for that folder. Next week’s guest can upload today and sleep soundly.

Once Herald verifies that your premiere played in full, your mix joins regular rotation right where it is in Dropbox. An interrupted set needs a review. A prerecorded podcast gets its scheduled airing and skips DJ rotation.

### When the thank-you lands

After a verified broadcast, the guest gets a thank-you with the airtime in Las Vegas. Later spins of the same mix don’t send another one.

For a live set, Herald waits for AutoDJ to come back and gives the DJ five minutes to reconnect. I’d hate to thank you for a fantastic night while you’re still rebooting the router. If you reconnect, the clock starts over at your next sign-off. With the monitor running about every five minutes, expect the email roughly **five to ten minutes after the final disconnect**.

{% include open-decks-flow.html view="after" %}

{% include guest-example.html view="thanks" %}

With **Radio only**, you might catch the mix again when Lounge24 plays it. The on-demand player requires your separate opt-in and a recording that passes the post-airplay checks. An eligible DJ mix appears with your name, genre, date and running time beside a little black record with a green L24 label. An opted-in podcast has a separate review before it appears on the selected show’s feed. [Guest Mix Archive](https://www.aklein.studio/guest-mixes)

## How the two Lounge24 Discord bots fit in

Once I confirm a slot, I want listeners to know when to tune in and where to talk. Those are two different jobs. Otherwise the bot that tells everybody “show starts in thirty” is also the bot that has to decide which bassline jokes belong on my website. I gave each job its own app.

{% include open-decks-flow.html view="discord" %}

### The form starts on the staff side

A request starts at aklein.studio. The Open Decks Worker sends the review email and queues a short staff notice. An authenticated poll from **Aegis**, my notification relay, also triggers the Worker to deliver a redacted update through a Discord webhook to the private Open Decks staff channel. I can see that a request came in and use the short reference to find it in Fastmail. Once we’ve agreed on a time, I confirm it from the private review page. Then Tone Cal becomes the handoff to the public site and the Events bot.

### Lounge24 Events gets the word out

A Cloudflare Worker checks the public Tone Cal feed and AzuraCast once a minute. A confirmed slot can get a **Confirmed on Lounge24** card in **#events-and-open-decks**, a Discord event with an **Interested** button and a reminder in the last 30 minutes. Discord displays the time in each listener’s time zone. The event links back to Studio Live. A recording swap keeps the calendar slot, so the RSVP stays put. A confirmed move changes the same calendar event and the bot reconciles the Discord listing. If we cancel a future show, the bot gives the calendar five minutes to settle before removing the tracked posts and its RSVP event.

The calendar tells the bot what’s booked. AzuraCast tells it what’s playing. The bot waits for the live encoder or the matching prerecorded premiere to start before sending **Listen live**, and keeps a receipt so the next poll can’t announce the same show again. I like an entrance. One is plenty. The calendar and public cards carry the show name, airtime and listening links. Guest email, verification and upload links stay in the private booking service.

### Lounge24 On-air Chat lets listeners choose what to share

Listeners talk in **#live-radio** on Discord. Anyone who wants a line to appear on [Studio Live’s On-air Chat](https://www.aklein.studio/live#on-air-chat) starts that message with **@Lounge24 On-air Chat**. The `/on-air-chat` command gives the instructions in a private reply.

A separate Cloudflare Worker reads the opt-in messages from that channel. The website shows the shared text and time. Discord usernames, attachments and embeds stay in Discord. Remove the mention or delete the message and the line drops out on a later refresh. Guests and listeners can follow along on the site and jump into Discord whenever they want to join the conversation.

## Keep a recovery copy and clear out test files

During replacement review I keep both takes in Dropbox. Once I’ve confirmed the switch and checked that nothing else is using the first one, I can move that first take into **Open Decks Archive → Replaced Originals**, filed by show date. The archive sits beside `stations` in Dropbox, outside the folders AzuraCast indexes. I can decide whether to keep that copy after the show. The selected file stays where Herald expects it to be.

Every morning Herald lists unused test recordings after checking booking references, playlists, requests, the queue and play history. A file name can suggest that a mix is a test. I still have to confirm the test booking and choose the exact file to archive. Herald checks the file and its references again before moving it into **Test Recordings**. The morning job produces a report. I trust my automation. I’ve also met the guy who wrote it.

## Inside the Open Decks automation pipeline

Here’s the part I had to draw out. DJ Final Final has moved to Saturday. The selected MP3 still has Friday’s date in its filename. Which night does it play?

**Saturday.** I’m perfectly happy to let a DJ name a file. I draw the line at letting the filename program the station.

{% include open-decks-flow.html view="automation" %}

### What lives where

- **www.aklein.studio** is the front door. Broadcast collects a request. Live shows confirmed airtimes and plays the stream.
- **guest.aklein.studio** serves the private pages from a Cloudflare Worker. The link in a DJ’s email opens the guest’s next step. I get separate links to review requests, confirm recording changes and check recordings for publication. My controls stay out of the guest’s way.
- **Fastmail** delivers the emails and hosts Tone Cal. The website and Lounge24 Events read that public schedule. The private booking record holds the recording choice and replay permission.
- **Herald** prepares the station. **AzuraCast** plays the audio and records what actually aired. The calendar can tell me we promised Saturday at 9:30. Only the station can tell me we delivered.

### What crosses the studio door

Here’s a useful way to picture it. Imagine I put a flyer for your show in the window. You’d expect to see your DJ name, when you’re playing and where to listen. You’d have a few questions if I’d also printed the key to the booth.

The public schedule gives the site and the Events bot the details for that flyer. The guest portal handles the private steps. For a live login or an upload, the link gets you to the right booking. A six-digit code sent to the original booking address verifies your email. Copy it in your mail app, then tap **Paste code** in the portal. You still get to check the digits before you send them. I keep analytics off those private pages.

I also tried opening two different booking emails in the same browser tab. At one point the address changed and the first guest’s name stayed put. Picture my finger hovering over **Cancel booking**. That was a good reason to give each link a fresh start and put the guest’s name and time right in the last confirmation.

If I catch a mistake, I have **10 seconds to hit Undo** while the review stays open. The browser waits before it sends the cancellation. That little pause saves me from trying to unsend an email, recover a slot and explain to a DJ why I’ve just canceled Saturday twice before breakfast.

### How Friday becomes Saturday without booking the DJ twice

The form on **aklein.studio** sends the request to a Cloudflare Worker. The Worker verifies the Turnstile response or the one-time email code and checks the submitted details. A Cloudflare Durable Object backed by SQLite coordinates calendar writes from Open Decks. That matters when I have two bookings open in two tabs. Yes, I included myself in the list of things that could go wrong.

For the move, the picker sends the new start time in UTC. The Worker looks up the original duration and asks Fastmail which events overlap that window with a [CalDAV time-range query](https://www.rfc-editor.org/rfc/rfc4791.html#section-9.9). It excludes the booking’s own calendar ID and checks again when I confirm the move. A green light in the picker can be ten minutes old by the time I finish listening to a track.

Now imagine I confirm the move, Fastmail saves Saturday and the connection drops before I get the reply. Did we move the show?

Before writing, the Worker saves the proposed change in the Durable Object. It updates the same calendar event using [`If-Match`](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1) with the event’s version tag, or **ETag**. If someone edited that event in Fastmail in the meantime, the stale write stops. If we lose the reply, the Worker reads the event back and compares it with the proposed change. The event keeps its ID, so we know exactly where to look.

### The button that disappeared under my finger

Imagine you press **Add to calendar** for Saturday’s set. Before you lift your finger, somebody books Sunday. My page used to rebuild the list when the schedule changed. The button looked exactly the same, but the browser had lost the one you pressed. One very ordinary tap, zero files.

Now an unchanged show keeps its button. The page prepares a small calendar file with the public title, start and end times and a link back to Live. Once that button is on screen, saving the file needs no second trip to the server. Move the show and the page builds a new file. Cancel it and the button goes away.

### How I tell two identically sized MP3s apart

On **guest.aklein.studio**, the browser splits the recording into 8 MiB chunks for temporary storage in Cloudflare R2. Herald streams each take into Dropbox under its own filename and verifies the byte count and content hash. Two MP3s can weigh exactly the same and have completely different basslines.

AzuraCast has to index the file before Herald can compare its full duration and expected playing time with the booked slot. If the station still can’t supply a usable duration after 15 minutes, Herald flags it for me. When I confirm a swap, the Worker checks the revision I reviewed and the fingerprints of both takes, then saves the new selection and radio permission together.

After airtime, Herald looks for a closed AzuraCast play-history entry matching **both the premiere playlist ID and the selected media ID**. It checks that the set started within the first two minutes and ran for the length of the file, allowing for crossfade and reporting delay. That’s the evidence that lets one DJ’s mix enter rotation while the other DJ’s mix waits in the same folder.

### Why the station runs on several clocks

On **Herald**, systemd timers start small Python jobs that talk to the booking service. For the station’s view of a file, schedule or broadcast, those jobs run PHP inside the AzuraCast container. Each timer counts from the end of its previous run, so these intervals are approximate.

**Every 90 seconds**, the delivery job asks which uploads need attention. While AzuraCast is still indexing a file, the guest can already have a receipt. I’m still waiting for the station to tell me what it can play.

**Every 45 seconds**, a separate job compares confirmed bookings with station access and upcoming premieres. A live DJ needs a login for the right window. A prerecorded guest needs a particular recording lined up for a particular time. A big file transfer can still be running while the station checks who’s due on the decks.

The live window and the cleanup schedule are separate, too. Herald checks about once an hour for temporary logins ready to retire. It waits seven days from the later of the scheduled end or the last completed broadcast. That preserves the station’s broadcast history. It doesn’t give you seven extra days on the decks.

**Every five minutes**, the recording monitor checks for finished broadcasts. The monitor waits five minutes after a disconnect before treating a live set as finished. You can reconnect while your login window is still open. The monitor and the grace period run on separate clocks. If I sign off just after the monitor runs, its next check can come a few seconds too early. I learned exactly how many seconds when I tried it myself.

### Giving the audio priority on Herald

I like knowing what’s going on under the hood at Lounge24. Turns out I had several monitoring tools asking the server the same questions while it was trying to get your set out to listeners.

I cut out the duplicate checks, spaced out the remaining ones and limited how much CPU the monitoring tools could use at once. I still get alerts if something goes wrong.

When Herald gets busy, Linux gives priority to **Liquidsoap**, which puts the stream together, and **Icecast**, which sends it to listeners. That gives the station more breathing room when background jobs kick in, so there’s less chance of a hiccup in the middle of your set. Herald automatically reapplies those priorities after a restart.

### What happens between the announcement and the next record?

One thing a faster server can’t fix is silence baked into a music file. I found a track that kept playing long after the last note had faded. As far as AutoDJ was concerned, the record was still going.

I checked both ends of the music in rotation. Herald now does the same for new tracks in the regular AutoDJ playlists. Where there’s extra silence, it can set **cue-in** and **cue-out** points in AzuraCast. That helps the announcer come in as the music ends and the next record start as she signs off.

The original files stay intact. The check skips guest recordings, station IDs and tracks I’ve cued by hand. If you’ve built a slow, quiet intro into your mix, you get to keep it.

### Who gets the last word?

Our announcer has sixteen recorded lines. Thirteen rotate between records. Two work after either a DJ or a podcast, and one specifically mentions the decks. A live connection doesn’t tell the station which kind of guest just signed off. I’d hate to thank a podcast host for the seamless blend between two interviews.

After ten seconds of steady live audio, the station gets one of those two all-purpose lines ready. The live feed has priority. When it disconnects, Liquidsoap finishes playing the buffered audio, plays the line and hands back to AutoDJ. If the DJ reconnects quickly, the live feed can take over again. The five-minute wait for the thank-you happens separately. Nobody has to listen to me checking Gmail for five minutes.

For a recorded premiere, the station knows what’s playing and how long it runs. It waits until the last few seconds to cue the return. That’s when the line about the decks gets a shot, too, if it’s a DJ set.

### What I let the system retry

During my production checks, Herald got an HTTP error asking for the upload queue. The next poll succeeded **91 seconds later**. Asking “anything waiting?” twice is harmless. Sending a guest two thank-you emails because the first one *might* have gone through is a little harder to explain.

So the Worker saves a receipt just before handing the thank-you message body to Fastmail over SMTP. If the connection fails before that point, the job can try again. If the reply disappears after the handoff starts, the receipt stays **unconfirmed** for review. When Fastmail accepts the message, the receipt says **accepted**. Seeing it land in the guest’s inbox is a separate check.

One more question. Who tells me if the machine doing the checking stops checking?

**Aegis** picks up private notifications and marks them delivered once ntfy, my push notification service, accepts them. **GateKeeper** watches the station jobs from a separate host and reports persistent failures and recoveries. Herald can restart an enabled timer that unexpectedly stopped. It leaves a timer I deliberately disabled alone. Every so often I do mean to turn something off.

## I booked the most difficult guest I could find

Me.

### What reached a real inbox

I put my own studio Gmail address in the guest field, published a temporary booking on the real Lounge24 calendar and went back to Gmail to see what actually landed. I clicked the links in those emails and entered the verification codes just like a guest would. I’m using `dj.final.final@example.com` here to keep the real address private.

For that first round I made two different one-minute test recordings with **exactly the same file size**. If I’d accidentally taught the station to identify a mix by its size, this was going to be a very short test.

1. **Replacement audio.** I sent the invitation, went through email verification and uploaded the second recording. After delivery I checked which recording the station would use. Still the first one. I confirmed the switch and checked again. This time it was the second.
2. **Calendar conflicts.** I picked a slot somebody already had, then tried one that overlapped by fifteen minutes. The picker stopped both. A start time right at the end of the other show passed. I also checked that the entire warning was readable on a 320-pixel-wide screen.
3. **The move.** I requested a different open day and confirmed it. The public listing moved once, the updated confirmation arrived in Gmail and the selected replacement was still attached to the booking.

I canceled the test before airtime, checked that the public listing disappeared and made sure the old review link had closed. I tested playout separately in an offline copy of the station software. As tempting as it was to premiere sixty seconds of test tone on a station run by a guy named Tone, I spared you.

I also ran a phone-sized booking through the production form. I got the confirmation and calendar invite in Gmail, verified the upload page and canceled the test. The cancellation email arrived and the Discord event and RSVP disappeared. The other guest’s slot stayed put. That last part matters a lot when you’re the other guest.

### What I tried to break

I held the calendar button down while the test schedule changed underneath it. Before the fix, both WebKit and Chromium lost the click. With the updated site, all 100 presses across four layouts saved one file apiece using sample events. I also downloaded a real public listing in both browsers and checked the file.

For the rotation test, I put three files in the same folder. One DJ had an original and a confirmed replacement. The other DJ had a set booked for later. After the first simulated premiere, the rotation playlist contained exactly one file, the selected replacement. I then tried giving the second DJ a play-history entry from the wrong playlist. The second mix joined rotation only after its own premiere playlist showed a complete play of that exact recording.

Those little test files caught something else. I’d checked whether an upload ran **over** its slot. A one-minute WAV fit inside an hour just fine. All I had to do was figure out what to play for the other fifty-nine minutes.

That first fix was too strict. In the offline station, a file more than a second off its booked length stayed out of the schedule. [A guest helped me catch the problem]({% post_url 2026-12-30-let-the-last-record-play-open-decks %}). Today, a one-minute WAV booked for an hour would still get flagged for review. A complete mix ending a minute early can play through and hand back to AutoDJ.

### What happened when I went live

For a one-minute rehearsal, I gave the monitor the same simulated play report twice. It generated one branded thank-you. The labeled preview I sent myself through Fastmail proved I could get an email into Gmail. I still wanted to hear what happened when I pulled the plug on a real broadcast.

Then I went live on Lounge24 with a minute of original music, signed off and let AutoDJ take over. Five minutes later I was refreshing Gmail, wondering who built this thing.

Oh, right.

Herald had checked **31 seconds too early**. On its next pass, nine minutes and forty seconds after I signed off, the mail server accepted the thank-you. I opened it in Gmail. I saw my guest name, my actual sign-off time in Las Vegas and the Open Decks link, all in the Lounge24 design. No attachment. No manual send. Apparently the one part of this process I still do by hand is refreshing my inbox.

### Two bookings, one real station

I’d tested a lot of the individual parts. Then I booked myself twice in one evening. For once, the opening act and the headliner had exactly the same taste in music.

**0 · Book it like a guest.** I used the public form at phone width, my studio Gmail inbox and two different edits of an original instrumental. One live slot, one prerecorded slot, both thirty minutes, both radio only. I left fifteen minutes between them so I could check the handoff to AutoDJ in the middle.

**1 · Check both sides of the invitation.** Two confirmations reached my inbox. I used the live guest link for the encoder login and the prerecorded link to upload the second set. The upload measured 30 minutes and a fraction of a second. I checked the station library before showtime. The file was there, with **zero playlists**. Perfect. Imagine tuning in early and hearing the encore.

**2 · Find it as a listener.** Discord showed both shows at the right times, each with a single confirmation and an RSVP. The two requests and the upload receipt stayed in the private staff channel. The first public reminder appeared at 8:30 p.m. Las Vegas time, half an hour before the first set.

**3 · Hear what actually went out.** My nine o’clock set started at 9:03:48. A station update rolled back just before I went on. The encoder waited until the stream and track information were back. I kept the original end time. Being the guy with the keys doesn’t get me extra minutes.

Discord showed me live. I also took eight seconds from the same stream you hear on the site and compared the audio with my original. They matched. A little green **Live** light is nice. Hearing the right record come out of the speakers is even nicer.

That test also caught a sneaky one. The track title on the website belonged to the record that finished **before** I connected. My ears were right and my own website was arguing with me. Now the player checks when the song started against when the DJ connected. If the title is left over from AutoDJ, you see who’s on the decks until a fresh track comes in.

**4 · Give the decks back.** I signed off at 9:30. The station closed one recording after 26 minutes and 12 seconds on air. Ten seconds later AutoDJ had the next record going. The temporary login switched off, and at 9:37 I opened a Lounge24 thank-you in Gmail. My sign-off time and the link back to Open Decks were right there in the message. No attachment to hunt for.

Those ten seconds bothered me. I’d expected to hear our announcer. The station log said she’d played once, but I hadn’t saved that stretch of the listener stream. So I took the end of my actual recording and replayed the handoff in an isolated copy of the station. Five seconds of buffered music came through, then her voice, then the next record. A timestamp in a log can tell me when the encoder hung up. Only the audio can tell me what you heard.

The website had a trick of its own. If the download paused while the browser still had music to play, the player could jump forward and skip a few seconds. That’s plenty of time to lose a whole station ID. I changed the player to check whether the audio is still moving before reconnecting. I could reproduce that skip in a test. I can’t tell you for sure what happened on my first listen.

**5 · Let the recording take the second shift.** At 9:45:18 the station started the second edit. I matched the sound coming out of the public player to the file I’d sent. Thirty minutes later, at 10:15:18, the station closed one complete play. Only then did that mix show up in the regular Prerecorded playlist.

This time I listened at the other end. Two checks of the public MP3 stream picked up the same five-second line, exactly once.

> One more time for our guest behind the decks. You’re on Lounge Twenty Four.

That little pause after “decks” lasted just over half a second. I know because apparently I’m now the kind of guy who measures the space between sentences. The next record came in at 10:15:23. Chrome and WebKit both played straight through.

**6 · Check the inbox and put the booth back the way I found it.** The second thank-you reached Gmail at 10:17. It showed the booked half hour, the Lounge24 artwork and the link back to Open Decks, all in the email itself. A recording can’t reconnect, so it doesn’t need the live DJ’s grace period.

I took my test mix back out of rotation. The next guest’s booking was still there, and neither of my sets showed up in the public replay archive. That last check was for every DJ who’s happy to play on the radio and wants to keep the recording off the web.

### What I’m still watching

I still want to book a slot in Safari on a physical iPhone, switch to Mail for the code and come back to finish the upload. A browser at the right width can tell me whether a button fits. It can’t tell me what happens when my phone decides it needs the memory for something else.

I also want a complete live slot from the first downbeat to the last, with the listener stream running through sign-off. Our late start cost me the first three minutes and 48 seconds. Next time, the station updates can wait until the booth is empty.

## What I learned

- **Listen where the listener listens.** A station can log the right file while a browser misses the best five seconds. Now I check the audio on the way out, too.
- **Keep the last good take.** Getting a file into Dropbox, finding it in AzuraCast and choosing it for air are three separate things. A guest deserves to know which one just happened.
- **Check both ends of the clock.** A short recording can leave as much of a mess as a long one. I check the file and the playing time.
- **Give a cancellation a receipt.** If you’ve made plans around a show, you shouldn’t have to refresh a calendar to figure out whether it’s still happening.
- **Book the last minute, too.** The easiest conflict to miss is the one that starts halfway through somebody’s set.
- **Read the calendar before you try again.** Losing a reply can mean the booking already moved. A second write is a lousy way to find out.
- **Sit on the other side of your own inbox.** I knew where every link went. Then I opened the emails as a guest and realized how much I was expecting somebody else to know.

To the guest who asked about sending another mix, thank you. That one question made me follow the whole booking from your side of the inbox. Next time you redo that last transition, send me the version you want people to hear. I’m going to give it those twenty minutes.

[Book a set on Open Decks](https://www.aklein.studio/broadcast#request-a-slot). Keep that confirmation email handy.
