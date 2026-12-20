# Pera Tracker

A simple personal money tracker in Philippine pesos (₱). Log what comes in and what goes out, and see where your money went.

**Use it:** https://lancebimbo-png.github.io/pera-tracker/

## Features

- Add expenses and income with an amount, a description, a category and a date.
- Your balance, plus this month's money in, money out and what's left over.
- "Where your money went": spending by category for any month.
- A six-month chart of money in vs. money out.
- Entries grouped by day, with search, a month filter, edit, delete and undo.
- No login or account. Starts empty, ready for your own entries.
- Works offline: after your first visit it opens and saves entries with no internet.
- Install it to your home screen or desktop like an app.
- Download a backup file and restore it on any device. Backup codes and a CSV copy for spreadsheets also work.

## Your data

Everything is saved in your own browser (localStorage). Nothing is sent to a server, and nobody else can see your entries. The app asks the browser to keep this storage, but clearing your browser data still deletes it, so download a backup now and then.

## Run it locally

There's no build step. The files are `index.html`, `sw.js` (offline support), `manifest.webmanifest` and `icon.svg`. Serve the folder:

```sh
npx serve .
```

Opening `index.html` directly works too, but offline support and installing need it served over http(s), because service workers don't run on `file://`.
