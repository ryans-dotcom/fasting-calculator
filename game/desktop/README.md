# Foldfall for Steam

An Electron app around the game. Runs offline; scores go to Steam's global leaderboards.

    npm install
    npm start            # try it, no Steam needed
    node test.js         # leaderboard logic against a fake Steam
    npm run build:win    # dist/win-unpacked, the folder you upload to Steam

Run `build:win` **on Windows**. A Windows build made on Linux or a Mac starts, but it lacks the
Windows half of the Steam library, so leaderboards would be dead.

## Turning Steam on

1. In Steamworks, create the app and put its number in `steamAppId` in `package.json`.
2. Download the Steamworks SDK and copy its `redistributable_bin` folder to
   `steamworks_sdk/redistributable_bin`. Valve does not allow it in a public repo, so git ignores it.
3. In App Admin, Stats & Achievements, Leaderboards, create these six. Fill in the Community Name on
   each, or the board won't show on the public Steam Community page.

   | Name | Sort | Display |
   | --- | --- | --- |
   | `climb_time` `birds_time` `duo_time` | Ascending | Time (milliseconds) |
   | `climb_height` `birds_height` `duo_height` | Descending | Numeric (centimetres) |

4. Build, then upload `dist/win-unpacked` with SteamPipe. The launch executable is `Foldfall.exe`.

## Known limits

- Scores come from the player's computer. Impossible values are refused, but a determined cheater can
  still post a believable fake. Remove those in App Admin, or add a server that replays runs.
- The Steam overlay (Shift+Tab) is not wired up and may not draw over the game.
- App icon and store artwork are still to be made.
