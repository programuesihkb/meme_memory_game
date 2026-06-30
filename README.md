# Meme Memory Card Game

A memory card game built with React and TypeScript that uses the Giphy API to populate the board with GIFs. Test your memory by clicking every card exactly once — but don't click the same one twice!

**Live demo:** [meme-memory-game-double-e.vercel.app](https://meme-memory-game-double-e.vercel.app/)

---

## How to play

1. The board loads with 20 GIFs from the selected category.
2. Click any card — the board shuffles after every click.
3. Your score increases by 1 for each unique card you click.
4. If you click a card you've already clicked, your score resets and a fresh set of GIFs loads.
5. Try to click all 20 cards without repeating — that's a perfect round.

Your **high score** tracks the best streak of the current session. It resets whenever a new set of GIFs loads.

---

## Features

- GIFs fetched from the Giphy API via a serverless proxy — the API key is never exposed to the browser
- Four categories to choose from: Classic Meme, Trending, Funny, Cute
- Fisher-Yates shuffle after every card click keeps the board unpredictable
- Loading spinner between category switches
- Score and high score display
- Responsive layout for mobile and desktop

---

## Tech stack

- React 18 + TypeScript
- Vite
- Giphy Search API
- Vercel Serverless Functions (API proxy)
- CSS with custom properties and nesting

---

## Running locally

```bash
npm install
```

Create a `.env.local` file at the project root:

```
API_KEY=your_giphy_api_key
```

Get a free API key at [developers.giphy.com](https://developers.giphy.com).

Then start the dev server using the Vercel CLI (required to run the serverless function locally):

```bash
npm install -g vercel
vercel dev
```
