[![Bounty](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/yovmiar19/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401-entry/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/yovmiar19/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401-entry/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

# Doppio poster — "Half Bangla. Half English. Fully noted."

Entry for the make.fun bounty [u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401): make an original poster about Doppio, post it on X, win $2.

## The poster

`poster.png` (1600×900) is a product-style transcript card, not an illustration. One real mixed Bangla–English meeting line — "Client-কে Friday-র মধ্যে deck টা পাঠাতে হবে, okay?" — with the words coloured by language (English in white, Bangla in peach), a coral arrow leading down to the action item it becomes: "Send deck to client — by Friday". The headline is "Half Bangla. Half English. Fully noted.", and the footer strip carries the facts: no bot joins, audio never stored, free 2 hrs/month with no card. The official Doppio logo appears unaltered (dark-background variant).

The poster was built as HTML with the exact logo SVG embedded inline and rendered to PNG in-session with the Playwright CLI (local Chromium, served on localhost).

## The post

The post text (posted by Yovmi from @iremen29) is his own-words hook, then the mandatory line exactly as written, then one make.fun play code:

```
Nobody in a real meeting speaks one language per sentence. Quote this with a line your team actually says 👇

AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio

makefun-feast-ladybug-spindle
```

## How this repo works

`POST.json` holds the URL of the X post. `main.ts` (Node 22, standard library only, no network at runtime) copies `POST.json` from the repository root to the output directory, where the house reads it:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
