# Earning money from ads

## The short answer

**Use Google.** It is the best and simplest fit for a new games site:

- Its **H5 Games Ads** are made for exactly this: a full-screen ad between pressing Play and the game starting.
- It publishes no minimum number of visitors. The larger networks do.
- One Google account covers both the ad before each game and the ads around the page.

The catch is that Google approves people, not code. Only you can apply, because the account is tied to your identity and your bank.

## What is already built

- A break before the game **every time a player opens or refreshes a game page and presses Play**.
- Four ways to fill it: your own promos, Google, a video ad tag from another network, or nothing. You choose under **Admin**, **Ads**.
- If a network has no ad, fails, or is blocked, the game starts anyway.
- Three ad spots around the page, kept clear of the Play button.
- `ads.txt`, Google's verification code and a privacy policy that covers ads, all filled in from your settings.
- A test mode, and a report of how many breaks showed an ad.

Until Google approves you, the site plays your own promos: "play this next", or a sponsor's picture you sold yourself.

## What you do

### 1. Now: get the site ready

1. Put it online on **your own domain** ([hosting guide](HOSTING.md)). Apply with that, not with the free test address.
2. In **Admin**, **Settings**, fill in your name and a contact email you check.
3. Publish **20 or more good games**. Google turns down thin sites. Twenty is my rule of thumb, not Google's.
4. Keep **Who can publish** on "I approve new creators first". Google holds you responsible for what people upload.

### 2. Apply for AdSense

About 15 minutes. Google [usually answers in a few days, but it can take 2 to 4 weeks](https://support.google.com/adsense/answer/12169212).

1. Go to [adsense.google.com/start](https://adsense.google.com/start/) and sign up. You must be 18 or older.
2. Enter your domain and your real name and address, as on your bank account.
3. Copy your publisher ID (`pub-` and 16 digits). Paste it under **Admin**, **Ads**, **AdSense publisher ID**, and save.
4. Back in AdSense, open **Sites**, **New site**, and enter your domain. Choose **AdSense code snippet**, tick the box, press **Verify**, then **Request review**. The code is already on your site.
5. In AdSense, open **Privacy & messaging** and switch on the messages for **European regulations** and **US states**. Without the European one, Google [limits the ads it shows there](https://support.google.com/adsense/answer/13554116).

### 3. Turn on ads around the page

1. In AdSense, open **Ads**, **By ad unit**, **Display ads**. Create three units, size **Responsive**, and press **Save and get code** for each. Copy the number after `data-ad-slot`.
2. In **Admin**, **Ads**, paste the three numbers and set **What fills the page spots** to **Google AdSense units**.

Leave **Auto ads** off in AdSense. They can land on top of the game.

### 4. Apply for the ad before each game

1. After AdSense approves you, press **Apply now** on [Google's H5 Games Ads page](https://adsense.google.com/start/h5-games-ads/). The form asks for your publisher ID and how many people play each day, so wait until you have some daily players. Write the true number from **Admin**, **Overview**. [Google does not guarantee approval](https://developers.google.com/ad-placement/docs/signup).
2. When Google says yes, open **Admin**, **Ads** and set **What plays before a game** to **Google H5 Games Ads**.
3. Tick **Google test mode**, save, and play a game to see a sample ad. Then **untick it** and save.

Google decides whether an ad is available each time, so some players will go straight into the game or see your promo.

### Rules that protect your account

- **Never click your own ads**, and never ask anyone else to. That is the most common way to lose the account. Use test mode.
- If you advertise the site, send people to the page your advert promised. [Never buy "traffic packages"](https://support.google.com/adsense/answer/48182), paid clicks or autosurf visits.
- The site is for a general audience. If you start promoting it to children under 13, set **Audience for page ads** to **Treat everyone as a child**.

### Which games earn less

Google [forbids ads](https://support.google.com/adsense/answer/10502938) beside sexual content, which the site bans anyway. Cartoon and video game violence is fine. Games about drugs are allowed here, but Google [limits ads](https://support.google.com/adsense/answer/10437795) beside them, so those pages earn less or nothing. If Google ever complains about one page, hide that game first and ask questions second: a warning counts against your whole account.

## If Google says no

Read the reason first. "Low value content" means more good games, then apply again. Meanwhile:

| Option | What to know | Where it goes |
|---|---|---|
| **Sell the spot yourself** | An AI tool or game studio pays you monthly. Works at any size. | Admin, Ads: sponsor picture, link and name |
| **[GameMonetize](https://gamemonetize.com/publishers)** | Made for small game sites. Pays the site 45%. | Video ad tag, if they give you one, or page header code |
| **[Nitro](https://nitropay.com)** | Better rates. Wants about 100,000 visitors a month. | Page header code |
| **[Playwire](https://www.playwire.com), [Venatus](https://www.venatus.com)** | Best rates. Want about 500,000 page views a month. | Page header code |

These requirements change, so check their sites. Come back to the bigger networks as you grow.

## What to expect

Ads pay by the thousand views, so early income is small. If 1,000 ads earn $3, which is only an example, 10,000 plays a month is about $30. Google pays once you reach [$100](https://support.google.com/adsense/answer/1709871). Growth comes from good games and people coming back.
