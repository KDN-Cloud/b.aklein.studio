---
layout: studio_post
toc: true
title: "Let the Last Record Play — Two Fixes for Open Decks"
date: 2026-12-30 08:57:00 -0800
open_decks_flows: true
author: Tone
description: "Trouble with the Lounge24 security check? Verify by email without starting over. Here’s how to book your full guest mix, right down to the last second."
image: /assets/images/studio-b-pioneer-dj.webp
tags:
  - lounge24
  - open-decks
  - guest-dj
  - azuracast
  - turnstile
---

I’ll go back and forth between two records trying to decide which one I want to close a set with. Then I’ll spend just as long deciding how much of that last record to let you hear.

So you can imagine how I felt when a guest I’d invited to play on [Lounge24 Radio](https://www.aklein.studio/live) got back to me about a mix I’d already listened to and loved. The music was still playing when the booked time ran out. My upload page wouldn’t take the file as it was.

And this was the **second** time we’d made it tough for the same guest to get a set on the air.

The first time, the security check on our [Open Decks form](https://www.aklein.studio/broadcast#request-a-slot) wouldn’t finish. We got the booking sorted out by email. Then the private upload link arrived and we hit the timing issue.

I’m really glad the DJ wrote back both times. I know how easy it is to close a tab and go on with your day.

## When the security check gets stuck

You’ve picked a night, worked out what time that is in Las Vegas, tracked down the link to your last set and typed a little something about your music. You hit **Send request**. The one thing holding you up is the part of the form that’s supposed to take care of itself.

That’s Cloudflare Turnstile. It helps keep automated junk out of my booking inbox. It checks your browser when you send. Most of the time you won’t have to do a thing.

My first suspicion was that something was getting in the way of that check. A browser privacy setting, a content-blocking extension or a filter on the network can let the rest of the page load just fine while blocking the little piece that talks to Cloudflare. [Cloudflare describes how that happens](https://developers.cloudflare.com/cloudflare-challenges/reference/supported-browsers/). I blocked the check on purpose in testing and watched the form keep the details I’d typed. I couldn’t tell what happened on that guest’s device.

What I *did* know was that I’d given everybody a way to email me, but no other way to finish the form.

<figure class="decks-flow">
  <figcaption><strong>One form, two ways to verify</strong>What happens if the browser check can’t finish?</figcaption>
  <ul class="decks-flow-outcomes">
    <li class="decks-flow-guard"><span class="decks-flow-owner">BEFORE</span><strong>Finish by email</strong>Open a draft, send me the details and wait for me to sort out the booking.</li>
    <li class="decks-flow-guest"><span class="decks-flow-owner">NOW</span><strong>Stay on the form</strong>Get a code, enter it in the same tab and send the request with your details in place.</li>
  </ul>
</figure>

The form can now retry the check on its own. You can also go straight to the email option if you know your browser tends to block these checks.

**If the security check won’t finish, leave the form open and choose Email me a code.** You can keep your privacy settings and extensions just as they are. Enter the six digits in the same tab within ten minutes, then tap **Send request**. Your details stay right where you left them.

Either way, your request comes to me for review. Prefer to talk to me directly? **Send request manually by email** lets you open a draft or copy the details into your own email.

Once I confirm a prerecorded set, you’ll get a separate email with your private upload link. That page asks for a fresh code to make sure it’s really you sending the file. You don’t need to book again.

## How long is an hour?

Apparently I had two answers to that question. The booking form let you pick a length in fifteen-minute steps. The upload page expected your file to match that choice **within one second**.

I’d put that check in for a good reason. In an early test, I sent the station a one-minute recording for an hour-long show. Technically, it fit. Good luck with the other fifty-nine minutes.

I got so busy making sure a partial upload couldn’t pass as a whole show that I missed something pretty obvious. Where on that form was a DJ supposed to put the seconds?

**You can enter them now.** Choose **Prerecorded**, open the finished file in your player and copy the hours, minutes and seconds into **Exact recording length**. The range is 30 minutes to four hours. That time goes all the way from the request to the station schedule.

Say your player reads **1:01:30**. Put in **1 hour, 1 minute, 30 seconds**. That’s the time I want to set aside for you from the start.

## What if you already booked the hour?

Keep your private link and send the whole mix. Finish uploading at least **30 minutes before airtime** so the station has time to check the file. A difference in running time alone won’t block the upload. Once the file arrives, the station checks that it got the whole thing, measures how long it plays and compares that with the calendar.

{% include guest-outro.html %}

If the first recording runs long and everything else checks out, Open Decks looks for room to extend the booking. **If the time is free, it adjusts the end automatically.** You keep your start time. If another guest has that time booked, live or prerecorded, your file stays off the air for me to review. We can work out another time for the whole set.

If you come in up to two minutes short, AutoDJ can pick up when the music ends. That’s the part of Lounge24 that plays records between shows. I don’t want it running your intro a second time or leaving everyone listening to an empty minute. Anything more than two minutes short stays off the air until I’ve checked whether part of the file went missing.

One thing I still handle personally is [switching to a replacement mix]({% post_url 2026-12-27-open-decks-replace-a-mix-and-reschedule %}#1-send-a-new-mix-without-losing-the-first-one). Your current take stays selected until I’ve reviewed and approved the new one.

## Give the live DJ a minute, too

You know when you get on the mic to thank everybody and then remember the one person who stayed up all night to tune in? I’d hate to cut you off halfway through their name.

Plan to finish on time. If you’re already live and the calendar has room, you can get up to **ten extra minutes** to wrap up. We leave a couple of minutes before the next booked show for the handoff. If somebody’s on right after you, count on the original end time. The extra time only applies while you’re connected, so don’t sign off expecting to log back in.

## My least exciting DJ set

For one of the soundchecks I played two tones. One stood in for the guest and the other for AutoDJ. Terrible set. Very easy to tell exactly where one ended and the other came in.

I ran that test away from the live stream and checked the recorded audio for a gap. The pitch changed cleanly. I ran the two examples above through a test calendar, too. Then I took the longer mix and booked another DJ right behind it. That last one had to stay off air. The next DJ deserves to hear their first record start on time just as much as I want you to hear the last one finish.

## What I learned from the other side of the form

I’d tested what happens when a file is missing most of the show. I hadn’t given enough thought to a perfectly good mix with a little music left at the end. And when I tested the form, I already knew what to do if something went wrong. That’s a pretty lousy way to find out whether the next person will know.

So now there are two questions on my soundcheck list. If I get stuck at the very last step, can I finish without typing everything again? And if I send the station the exact mix I want people to hear, do I get to hear the whole thing?

I take a lot of pride in how we run Lounge24. I love that one request can put a show on the calendar, get the right file to the station and bring the music back in when you’re done. My favorite part is still getting an email from a DJ I’ve never met, putting on their mix and thinking, *Oh man, I’d love to have you on.*

That’s the part I want to spend my time on. You’ve already done your part by putting a set together. I want the rest to be easy.

To the DJ who took the time to tell me where things got in the way, thank you. You made the next guest’s night a little easier.

[Have a look at the calendar](https://www.aklein.studio/live#calendar) and [come play a set on Open Decks](https://www.aklein.studio/broadcast#request-a-slot). I’d love to hear what you close with.

Much love from Las Vegas!<br>
Tone
