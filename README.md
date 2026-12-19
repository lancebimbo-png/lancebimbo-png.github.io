# Pera Tracker

A simple personal money tracker in Philippine pesos (₱). Log what comes in and what goes out, and see where your money went.

**Use it:** https://lancebimbo-png.github.io/pera-tracker/

## Features

- Add expenses and income with an amount, a description, a category and a date.
- Your balance, plus this month's money in, money out and what's left over.
- "Where your money went": spending by category for any month.
- A six-month chart of money in vs. money out.
- Entries grouped by day, with search, a month filter, edit, delete and undo.
- Sample entries on first visit, removed with one click.
- Backup code to move your entries to another device, and a CSV copy for spreadsheets.

## Your data

Everything is saved in your own browser (localStorage). Nothing is sent to a server, and nobody else can see your entries. Clearing your browser data deletes them, so copy a backup code now and then.

## Run it locally

It's a single `index.html` with no build step. Open it in a browser, or serve the folder:

```sh
npx serve .
```
