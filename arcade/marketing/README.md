# Advertising the site

Everything here is ready to upload. The videos are real play filmed from the starter games, and the screenshots are the real upload page.

Replace `YOUR-DOMAIN` in every link. The tags after the `?` are what make each advert show up on its own line under **Admin**, **Campaigns**, so keep them.

## For people who make games

| File | Headline | Link |
|---|---|---|
| `creators/how-it-works.mp4` | You made a game with AI. Here is where people can play it. Free hosting, no build step. | `https://YOUR-DOMAIN/create?utm_source=reddit&utm_campaign=creators&utm_content=video` |
| `creators/ad-a.png` | Your AI made a game. Paste the code and get a page anyone can play. | `https://YOUR-DOMAIN/create?utm_source=reddit&utm_campaign=creators&utm_content=ad-a` |
| `creators/ad-b.png` | We host games people made with AI. There is a gap where yours goes. | `https://YOUR-DOMAIN/create?utm_source=reddit&utm_campaign=creators&utm_content=ad-b` |

## For people who play games

| File | Headline | Link |
|---|---|---|
| `players/night-overpass.mp4` | An AI wrote this whole racing game. The closer you cut it, the more you score. | `https://YOUR-DOMAIN/game/night-overpass?utm_source=reddit&utm_campaign=players&utm_content=overpass` |
| `players/thistle-keep.mp4` | Tower defense, but the towers are plants. Free in your browser, no sign-up. | `https://YOUR-DOMAIN/game/thistle-keep?utm_source=reddit&utm_campaign=players&utm_content=keep` |
| `players/lantern-keeper.mp4` | One lantern. A whole lot of moths. How long can you keep it lit? | `https://YOUR-DOMAIN/game/lantern-keeper?utm_source=reddit&utm_campaign=players&utm_content=lantern` |

Each video has a matching picture for networks that ask for a thumbnail. All are 1080 × 1350 (4:5). Videos run about 12 seconds and make sense without sound.

## If you change the site's name

The name is drawn into the ads. Rebuild them on a computer with Playwright and ffmpeg: run `tools/film.cjs` and `tools/film-upload.cjs`, then `node marketing/tools/compose.cjs <film folder> "New Name"`.
