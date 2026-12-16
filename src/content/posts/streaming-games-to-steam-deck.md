---
title: Streaming games from PC to Steam Deck properly
description: Streaming from my PC to my Steam Deck is janky, especially since my monitor is ultrawide and my TV is 4k. Here's how I fixed it.
date: 2026-12-16T21:57:17Z
cover: ../../assets/covers/streaming-games-to-steam-deck.jpg
tags: [gaming, tools, dev, c]
---

I love my Steam Deck. I use it a _lot_. It works great for lower end games which don't need too much performance, but when I want to play something a little more demanding, it doesn't quite hold up.

My PC is much more powerful, but my monitor is an ultrawide (3440x1440) so it always renders like crap when I want to stream a game to my deck - especially if it's connected to my (4K) TV.

I've looked into Apollo and Moonlight in the past, but I wasn't keen on the setup and it didn't work as well as I'd hoped - so I figured I'd build something a little more streamlined.

Introducing: [DeckDisplay](https://github.com/DannyBattison/deck-display)

What I wanted was a really lightweight tool which could hook the incoming request from the deck and manage my monitors (i.e. disable them) and launch a virtual display at the requested resolution as soon as I request a stream from the deck. The result is seamless: no matter whether the game normally runs on my main display or my second, full screened or windowed, it runs at a resolution matching the requested size directly on the deck. It also minimises all my active windows, so nothing shows in the foreground when I launch a game. Once I close the game, the VDD is disabled again and the displays are restored, along with all their original window sizes.

I opted for C for this since I needed something performant and lightweight, with the smallest possible footprint. It runs a simple system tray app which offers a context menu to disable etc.
