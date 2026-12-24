# Putting the site online

There are three ways. They run the same site, and you can switch later.

| | Cost | Handles a crowd | Your work |
|---|---|---|---|
| **A. Cloudflare** (recommended) | $5 a month, plus a domain | Yes, by itself, worldwide | About 30 minutes, once |
| B. Your own computer | Free, plus a domain | Limited by your home internet | About an hour, and the computer stays on |
| C. A rented server | About €6 a month, plus a domain | One machine's worth | About an hour, and you look after it |

**Why A.** Game sites send out a lot of data. Many hosts charge for that; Cloudflare does not. The $5 plan includes 10 million requests a month. Allowing 50 requests for each visit, that is about 200,000 visits. Every 100,000 visits after that add about $1.50. Files are stored for free up to 10 GB, then for about 2 cents per GB a month. ([Workers prices](https://developers.cloudflare.com/workers/platform/pricing/), [storage prices](https://developers.cloudflare.com/r2/pricing/))

You can start on Cloudflare's free plan to look around. It allows 100,000 requests a day, but only 10 milliseconds of computing per request, and signing in can need more than that. Move to the $5 plan before you invite people.

---

## A. Cloudflare

### 1. Make a Cloudflare account

1. Sign up at [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) and confirm your email.
2. Open **Storage & databases**, **R2**, **Overview** and switch it on. It asks for a card, and the first 10 GB are free.
3. For the real launch, open [the plans page](https://dash.cloudflare.com/?to=/:account/workers/plans) and choose **Workers Paid**, $5 a month.

### 2. Domain

Ad networks only approve a site on its own domain, so buy one before you apply for ads.

- **New domain:** in Cloudflare, open **Domain Registration**, **Register domains**, search for the name and buy it. It is then connected already.
- **Domain you already own:** choose **Add a domain**, then copy the two nameservers Cloudflare gives you into the settings at the company you bought it from. Wait until Cloudflare says **Active**.

### 3. Make a key that lets GitHub upload the site

1. Open [this link](https://dash.cloudflare.com/profile/api-tokens?permissionGroupKeys=%5B%7B%22key%22%3A%22workers_scripts%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22workers_r2%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22d1%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22account_settings%22%2C%22type%22%3A%22read%22%7D%2C%7B%22key%22%3A%22workers_routes%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22dns%22%2C%22type%22%3A%22edit%22%7D%2C%7B%22key%22%3A%22zone%22%2C%22type%22%3A%22read%22%7D%5D&accountId=%2A&zoneId=all&name=Games%20site). It fills in the form for you.
2. Check that these seven permissions are listed, and add any that are missing:
   - Account: **Workers Scripts, Edit**. **Workers R2 Storage, Edit**. **D1, Edit**. **Account Settings, Read**.
   - Zone: **Workers Routes, Edit**. **DNS, Edit**. **Zone, Read**.
3. Press **Continue to summary**, then **Create Token**. Copy the token. Cloudflare shows it once.
4. Copy your **Account ID** too. It is on the **Workers & Pages** page, under **Account Details**.

### 4. Give the key to GitHub

In your GitHub repository, open **Settings**, **Secrets and variables**, **Actions**, and press **New repository secret** three times:

| Name | Value |
|---|---|
| `CLOUDFLARE_API_TOKEN` | The token from step 3 |
| `CLOUDFLARE_ACCOUNT_ID` | The account ID from step 3 |
| `SETUP_KEY` | Any long password you make up, 12 characters or more |

Secrets stay hidden, even in a public repository. Never put them in a file.

### 5. Press the button

The button only appears once this code is on the repository's `main` branch.

1. Open the **Actions** tab, choose **Deploy the games site**, then **Run workflow**.
2. Type your domain, such as `example.com`. Leave it empty for a free test address.
3. Wait for the green tick, about 3 minutes. A new domain can take a few minutes more.
4. Open `https://your-domain/setup`, type your `SETUP_KEY`, and create your owner account.
5. Open **Admin** and follow the launch list.

To update the site later, press **Run workflow** again. Games, accounts and settings are kept.

To save typing the domain each time, add a variable called `SITE_DOMAIN` under **Settings**, **Secrets and variables**, **Actions**, **Variables**.

### From your own computer instead

With Node.js installed, steps 3 to 5 become:

```
cd arcade
npm install
SITE_DOMAIN=example.com npm run deploy
```

It opens your browser to sign in to Cloudflare, does the rest, and prints your setup key.

### Games address (optional, best quality)

By default every game runs in a sealed frame on your main address. That is safe and works for nearly everything. Giving each game its own address lets browsers use more of their speed features, which helps large Unity and Godot games.

1. Buy a second, cheap domain on the same Cloudflare account. Nobody has to like the name, because players never type it.
2. Run the workflow again and enter it under **Domain for the games themselves**. The rest is automatic.

If it says it could not create the DNS record, add it by hand under that domain's **DNS**, **Records**: type `AAAA`, name `*`, address `100::`, proxy on.

---

## B. Your own computer

Good for trying things out or a small audience. The site is down whenever the computer, power or internet is. Every player downloads games over your home **upload** speed, and at 20 Mbit/s a 10 MB game takes one player 4 seconds and ten players at once 40 seconds. Check that your internet provider allows it.

A Cloudflare Tunnel makes the site reachable without opening your router or showing your home address. It is free. You need a domain on a free Cloudflare account (step A2) and [Docker Desktop](https://www.docker.com/products/docker-desktop/).

1. In Cloudflare, open **Networking**, **Tunnels**, and press **Create a tunnel**. If it asks where the tunnel runs, pick **Docker**. In the command it shows, copy only the long text after `--token`.
2. In the `arcade` folder, copy `.env.example` to `.env`. Fill in `SITE_DOMAIN`, `SETUP_KEY` and `TUNNEL_TOKEN`.
3. Run `docker compose --profile tunnel up -d --build`.
4. Back in the tunnel, open **Routes**, press **Add route**, then **Published application**. Choose your domain and enter `http://site:3000` as the **Service URL**.
5. Open `https://your-domain/setup`.

In the computer's settings, turn off sleep and make Docker start when it starts.

---

## C. A rented server

Any small Linux server works. [Hetzner Cloud](https://www.hetzner.com/cloud/) starts around €6 a month. Choose **Ubuntu**, at least 2 GB of memory, and a place near your players.

1. At your domain company, point the domain and `www` at the server's IP address (two `A` records).
2. Sign in to the server and run:

```
curl -fsSL https://get.docker.com | sh
git clone https://github.com/YOUR-NAME/YOUR-REPOSITORY.git site
cd site/arcade
cp .env.example .env
nano .env        # fill in SITE_DOMAIN and SETUP_KEY
docker compose --profile server up -d --build
```

3. Open `https://your-domain/setup`. The security certificate is created for you.

To update: `git pull`, then the last command again.

---

## Backups

**Cloudflare** keeps your database history for 30 days on the paid plan ([Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/)). For your own copy of accounts, settings and scores, run this now and then:

```
npx wrangler d1 export ai-games --remote --output backup.sql
```

**Your own computer or server:** everything is in one folder. This saves it to `backup.tgz`:

```
docker compose stop site
docker compose run --rm --no-deps -u root -v "$PWD:/out" --entrypoint tar site czf /out/backup.tgz /data
docker compose --profile server up -d      # or --profile tunnel
```

A backup holds people's email addresses. Keep it private, and never add it to the repository.

## Password emails

People who forget a password need an email. Set this up before you invite a crowd.

1. Make a free account at [resend.com](https://resend.com). It sends up to 100 emails a day, 3,000 a month ([prices](https://resend.com/pricing)).
2. Open **Domains**, add your domain, and press **Sign in to Cloudflare**. It fills in the records for you. Wait until the domain says verified.
3. Open **API Keys** and create a key.
4. Add two more GitHub secrets, next to the other three: `RESEND_API_KEY` with the key, and `MAIL_FROM` with a sender such as `AI Games <hello@example.com>`. Then press **Run workflow** again.

For B and C, put both in `.env` instead. Without this, press **Password link** next to the person under **Admin**, **People**, and send them the link yourself.

## If something goes wrong

| What you see | What to do |
|---|---|
| "R2 storage is not switched on yet" | Step A1, part 2, then run it again |
| "Cloudflare did not accept the API token" | Make the token again (A3) and replace the GitHub secret |
| "is not on your Cloudflare account yet" | Finish step A2 and wait for **Active** |
| The domain shows a security warning | Wait. A brand-new domain usually gets its certificate in 15 minutes, but it can take [up to 24 hours](https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/enable-universal-ssl/) |
| `/setup` says the key is wrong | It must match `SETUP_KEY` exactly. Change the secret and run the workflow again |
