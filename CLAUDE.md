# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

League of Legends–themed hangman game (React 19 + Vite 8 + TypeScript 7 + Tailwind 4 + motion). The player guesses a random champion's name; scores are posted to a separate ranking API (Node/MongoDB, not in this repo). UI text and README are in Portuguese.

## Commands

- `npm run dev` — Vite dev server (`--host`, exposed on LAN)
- `npm run build` — `tsc` type-check, then `vite build` (the type-check is the only static check; there is no linter or test suite)
- `npm run preview` — serve the production build

## Environment

Copy `.env.example` to `.env`. Two Vite env vars, consumed in `src/services/api.ts`:

- `VITE_API_CHAMPIONS` — URL of a Riot Data Dragon `champion.json` (e.g. `https://ddragon.leagueoflegends.com/cdn/<version>/data/pt_BR/champion.json`); the response's `data` object is mapped to `{id, name, title}`.
- `VITE_API_KEY` — despite the name, this is the **base URL of the ranking API** (`GET /ranking`, `POST /ranking/new` with `{nick, points}`), not a key.

Champion loading art comes directly from `ddragon.leagueoflegends.com`; `src/services/getSplash.ts` preloads/decodes it and returns the plain URL. Don't switch back to blob object URLs: revoking them leaves the result modal's `<img>` blank in some browsers.

## Architecture

- `src/context/global.tsx` — `GlobalProvider` owns champion loading. The champion list is fetched once and cached in a ref; `fetchList()` picks a random champion (never the same one twice in a row), loads its art (stale overlapping calls are ignored via a request counter) and exposes `currentChampion`, `isLoading`, `loadError`.
- `src/App.tsx` — all game state. Hits, misses, `isWinner`, `isLoser` (`MAX_MISSES` = 6) are **derived** from `guessed`. An effect on `isOver` (guarded by `finishedRef`) scores the round once, posts it, plays the sound, fires confetti on a win, and opens the result modal after a short delay. A single `panel` state controls which overlay is open (help / ranking / credits / nick). Physical keyboard input (a–z, Enter for the next round) is handled here and ignored while any overlay is open.
- `src/functions/word.ts` — only a–z (accents stripped) must be guessed; spaces, apostrophes, dots, `&` are always shown. Use these helpers anywhere letters are compared.
- `src/functions/calculatePoints.ts` — win = `(name length − count of repeated chars − misses + 6) × 10`, loss = `-100`. The formula is kept stable so new scores are comparable with existing ranking data.
- `src/components/Modal.tsx` — shared accessible dialog (Esc, backdrop click, focus trap, focus restore; `data-autofocus` picks the initial focus). `variant="side"` is the right-hand drawer used by `Ranking`. Omitting `onClose` makes it non-dismissible (first-visit nick prompt).
- `ChampionPortrait` blurs/desaturates the art according to guess progress and fully reveals it when the round ends — this is the game's main visual hook.
- Player identity is just a nickname in `localStorage` (`nick`); `muted` is also persisted there (`useLocalStorage` hook). The first nick save posts an initial 0-point entry, as before.

## Styling

Tailwind 4 configured in CSS only (`src/styles/global.css`, `@theme`), no `tailwind.config` file. Palette tokens: `night`, `steel`, `line`, `gold`, `ivory`, `mist`, `hit` (correct), `miss` (wrong). Fonts: `font-display` = local Beaufort (`src/fonts/`), `font-sans` = Manrope (`@fontsource-variable`). Custom breakpoint `xs` (380px) and variant `tall:` (min-height 760px). Compose classes with `src/functions/cn.ts` (clsx + tailwind-merge). Animations use `motion/react`; `MotionConfig reducedMotion="user"` in `main.tsx` respects reduced-motion preferences.
