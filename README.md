# Loud O' Clock

A kid-friendly time-telling webpage: an analog clock shows the current time, and pressing **"What's the time?"** speaks the time in plain English (e.g. "It's half past three.").

## How to run

1. Open [index.html](index.html) in a modern browser (Chrome, Firefox, Safari, Edge).
2. Or serve the folder with a local server, for example:
   - `npx serve .`
   - `python3 -m http.server 8000` then visit `http://localhost:8000`

## Features

- **Clock face** – Analog clock with hour, minute, and second hands, updated every second.
- **Time in plain English** – Text under the clock (e.g. "It's ten past nine.").
- **What's the time?** – Button speaks the current time using the browser’s text-to-speech (Web Speech API).

No build step or backend required. Works best in a browser that supports the Web Speech API (e.g. Chrome, Edge, Safari).
