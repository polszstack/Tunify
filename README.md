# Tunify

Tunify is a vocals-only song-guessing game: enter your name, choose a music mix, then guess from a short Deezer preview of the original recording. Lyrics are not displayed. Pick from Pop, Rock, OPM, R&B / Soul, Dance, Indie, Soundtracks, Classics, or a decade from the 60s through the 2020s. OPM tracks are exclusive to the OPM mix; non-OPM tracks can also appear in matching genre and decade mixes. Each mix shows its available song count. Rounds use a fixed 30-second timer.

Previews autoplay each round; after a guess, skip, or timeout, a 3-second countdown starts the next song. Each game has up to 15 unique songs and prioritizes songs you have not played on this device before. Played-song history is shared across genres and saved in browser storage, so no account is needed. If a mix has fewer than 15 tracks, the game uses its available tracks; once all songs in a mix have been played, songs can recur. The OPM mix includes 145 Filipino tracks spanning classics through current releases, including popular modern songs from artists such as Maki, Arthur Nery, Dionela, SB19, BINI, Adie, and Rob Deniel. The genre catalog includes a wider range of R&B, indie, soundtrack, classic, and dance songs. Finish a mix to see your score and a personalized message, then choose another mix or start a fresh run. Use the first-letter clue if you get stuck and build a streak.

## Run locally

```sh
npm install
npm run dev
```

Each round searches Deezer for `<song title> <artist>` and uses a preview matching the original artist. Vite proxies the API request in development to avoid browser cross-origin restrictions.

## Build

```sh
npm run build
npm start
```

The production server serves the built app and proxies Deezer Search API requests. Use Node.js 18 or newer.
