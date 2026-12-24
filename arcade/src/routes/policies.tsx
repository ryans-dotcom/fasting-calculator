import { Hono } from 'hono'
import { type AppEnv, type Ctx } from '../context.ts'
import { allow, SESSION_DAYS } from '../lib/auth.ts'
import { AGES, CONTENT } from '../lib/content.ts'
import { gameBySlug } from '../lib/games.ts'
import { hideIfManyAgree, LEGAL_HOURS, type Reason, reference, URGENT } from '../lib/takedown.ts'
import { cleanText, now, randomId } from '../lib/util.ts'
import { Doc, Email, who } from '../views/doc.tsx'
import { alertOwner } from './api-player.ts'

export const policies = new Hono<AppEnv>()

/* ---------- content rules ---------- */

policies.get('/guidelines', (c) =>
  c.html(
    <Doc c={c} title="Content rules" updated description="What games may and may not contain. No nudity, no pornography, nothing illegal.">
      <p>These rules cover everything people publish here: games, covers, titles, descriptions, prompts and player names. AI-made and hand-drawn pictures count exactly the same as photos.</p>

      <h2 id="never">Never allowed</h2>
      <p><strong>Nudity, pornography and sexual content are banned completely. No warning, no age rating and no “it is only a cartoon” makes them acceptable.</strong></p>
      <ul>
        <li><strong>Nudity or sexual content of any kind.</strong> That includes sex acts, visible genitals, nipples or buttocks shown sexually, “undress” and strip games, fetish content, hentai, sexual dating games, sexual sounds or text, and links to any of it.</li>
        <li><strong>Anything that sexualises a child or a childlike character,</strong> real, drawn or AI-made. We remove it, close the account and report it to the National Center for Missing &amp; Exploited Children and the police.</li>
        <li><strong>Intimate pictures of real people without their consent,</strong> including fakes and “deepfakes”. The person shown can use our <a href="/takedown">removal form</a> without an account.</li>
        <li><strong>Sexual violence,</strong> in any form and for any reason.</li>
        <li><strong>Hate.</strong> Attacks on people for their race, religion, nationality, disability, sex, sexual orientation or gender identity, and symbols or slogans that celebrate hate groups.</li>
        <li><strong>Terrorism and mass killings.</strong> Recruiting for or praising violent groups, or games that recreate a real massacre.</li>
        <li><strong>Threats, bullying or violence against real people,</strong> including politicians, celebrities and people you know. No private information about anyone.</li>
        <li><strong>Violence against children</strong> as the aim of the game, and torture or animal cruelty for its own sake.</li>
        <li><strong>Encouraging suicide, self-harm or eating disorders.</strong></li>
        <li><strong>Real drug or weapon dealing.</strong> No selling, no links to sellers, and no instructions for making, buying or using real drugs, weapons or explosives.</li>
        <li><strong>Gambling with real money,</strong> crypto or prizes of value, or links to it.</li>
        <li><strong>Scams and harmful code.</strong> Asking players for passwords, payment details or personal information, malware, crypto mining, trackers, pop-ups, or your own ads.</li>
        <li><strong>Work you have no right to use.</strong> Characters, music, art, names or code that belong to someone else. “The AI made it” is not permission. See <a href="/copyright">copyright</a>.</li>
        <li><strong>Anything else that is illegal</strong> in the United States or where you live.</li>
      </ul>

      <h2 id="allowed">Allowed, with the right age rating</h2>
      <p>Games can be tense, violent, dark or grown-up. These are fine when you tick the matching box as you upload:</p>
      <ul>
        <li><strong>Video game violence.</strong> Shooters, fighting games, war, horror, monsters, blood and gore.</li>
        <li><strong>Drugs, alcohol and tobacco as part of the game.</strong> A crime story, a potion that makes the screen wobble, a tycoon game about a fictional cartel. The line is real life: do not sell, teach or encourage real drug use.</li>
        <li><strong>Crime stories,</strong> heists, gangsters and villains.</li>
        <li><strong>Strong language,</strong> apart from hateful slurs.</li>
        <li><strong>Pretend gambling,</strong> such as poker with play chips, that costs nothing and pays nothing.</li>
        <li><strong>Difficult subjects,</strong> such as war, addiction or grief, handled with care.</li>
      </ul>

      <h2 id="ratings">Age ratings</h2>
      <div class="scroll"><table>
        <thead><tr><th>Rating</th><th>What it can contain</th></tr></thead>
        <tbody>{Object.values(AGES).map((a) => <tr><td><strong>{a.label}</strong></td><td>{a.about}</td></tr>)}</tbody>
      </table></div>
      <p>Creators choose the rating and tick what the game contains: {Object.values(CONTENT).map((k) => k.label.toLowerCase()).join('; ')}. A game with blood, drugs, strong language or pretend gambling cannot be rated “Everyone”. Players see all of this before they press Play. If a rating is wrong, we change it.</p>

      <h2 id="quality">Good manners</h2>
      <ul>
        <li>Say what the game is. Misleading titles and covers get taken down.</li>
        <li>Say if the game has flashing lights. They can cause seizures.</li>
        <li>No empty, broken or copy-pasted uploads that only fill space.</li>
        <li>Test your game on a phone before you say it works on phones.</li>
      </ul>

      <h2 id="enforcement">How we enforce this</h2>
      <ul>
        <li>{c.var.s.publishing === 'open' ? 'New games are checked for banned words before they go live, and we review the ones that raise a question.' : 'A person looks at every new creator’s game before anyone else can play it. Titles, descriptions and code are also checked for banned words.'}</li>
        <li>Anyone can report a game with the link under it. No account is needed. Reports about nudity, children or intimate images are handled first, and a game can be hidden while we look.</li>
        <li>Games that break the rules come down. For anything in the first four points above, or anything illegal, the account is closed at once. For the rest, repeat offenders lose their account.</li>
        <li>When we remove a game for these reasons, we also block exact copies of its files.</li>
        <li>If you think we got it wrong, write to <Email c={c} /> with the name of the game. A person will look again.</li>
      </ul>
    </Doc>,
  ),
)

/* ---------- players ---------- */

policies.get('/play-safe', (c) =>
  c.html(
    <Doc c={c} title="Player rules and safety" updated description="Age ratings, flashing lights, fair play on leaderboards, and what games here can and cannot do.">
      <h2>Flashing lights</h2>
      <p class="notice">A small number of people can have a seizure when they see flashing lights or patterns, even if they have never had one before. If you feel dizzy, your sight changes, or your eyes or muscles twitch, stop playing at once and talk to a doctor.</p>
      <p>Creators have to say when a game flashes, and it shows under the Play button. We cannot test every moment of every game, so please take care.</p>

      <h2>Age ratings</h2>
      <p>Look for the rating beside the Play button. It also lists what is in the game, such as blood or drug references.</p>
      <ul>{Object.values(AGES).map((a) => <li><strong>{a.label}.</strong> {a.about}</li>)}</ul>
      <p>If you are under 17, do not play games rated Mature 17+.</p>

      <h2 id="leaderboards">Leaderboards and fair play</h2>
      <ul>
        <li>You need a free account to put a score on a leaderboard. You must be 13 or older to have one.</li>
        <li>Your player name and your best score are public. Do not use your real name.</li>
        <li>Play for your scores. No cheats, bots, altered games or made-up results.</li>
        <li>Offensive names are removed, along with their scores.</li>
        <li>You can take down any of your scores from the <a href="/leaderboards">leaderboards page</a>.</li>
        <li>Scores are counted on your own device, so we cannot promise that every one is honest. Creators and the site can remove scores that look wrong. There are no prizes.</li>
      </ul>

      <h2>What games here can and cannot do</h2>
      <ul>
        <li>Each game runs in a sealed box. It cannot see your account, your files or other websites you use.</li>
        <li>No game here will ever need your password, your bank card or your address. If one asks, close it and report it.</li>
        <li>Games cannot take payments or open other websites.</li>
        <li>There is no chat, so nobody can message you through this site.</li>
      </ul>

      <h2>Ads</h2>
      <p>A short break before each game pays for the site. Ads are always marked, and you never have to click one. If an ad looks fake or upsetting, tell us at <Email c={c} />.</p>

      <h2>Your progress</h2>
      <p>Saved games live in your own browser. Clearing your browser’s data deletes them, and they do not move between devices. Leaderboard scores are kept with your account.</p>

      <h2>Look after yourself</h2>
      <p>Take a break of ten minutes every hour. Stop if your hands, eyes or head hurt. Do not play while driving, cycling or walking near traffic.</p>
      <p>If you are thinking about hurting yourself, please talk to someone now. In the United States you can call or text 988 at any hour. In other countries, <a href="https://findahelpline.com" rel="noopener">findahelpline.com</a> lists free help near you.</p>

      <h2>See something wrong?</h2>
      <p>Use “Report a problem with this game” under any game. For nudity, abuse or anything illegal you can also use the <a href="/takedown">removal form</a>.</p>
    </Doc>,
  ),
)

policies.get('/parents', (c) =>
  c.html(
    <Doc c={c} title="For parents" description="What children can come across here, what we collect, and how to get help.">
      <p>{c.var.s.site_name} is made for a general audience of teenagers and adults. It is not directed at children under 13.</p>
      <ul>
        <li><strong>No nudity or pornography.</strong> Sexual content is banned completely. See the <a href="/guidelines">content rules</a>.</li>
        <li><strong>Some games are violent or mention drugs,</strong> as many video games do. Every game shows an age rating, and games rated Mature 17+ ask for a confirmation before they start. That is a question, not proof of age, so please check what your child is playing.</li>
        <li><strong>No account is needed to play.</strong> We do not ask players for a name, an age or an email.</li>
        <li><strong>Accounts are for people 13 and older.</strong> They are used for leaderboards, favorites and publishing games.</li>
        <li><strong>No chat, comments or messages.</strong> Strangers cannot contact your child here. Player names on leaderboards are public, so ask your teenager not to use their real name.</li>
        <li><strong>Nothing to buy.</strong> Games cannot take payments, open pop-ups or send players to other websites. There are ads before and around games.</li>
      </ul>
      <h2>Blocking the site or limiting time</h2>
      <p>Phones, tablets and computers have family controls built in. Look for Screen Time on Apple devices, Family Link on Android, and Family Safety on Windows. You can use them to block this site or set a daily limit.</p>
      <h2>Tell us</h2>
      <p>If you find something that should not be here, use “Report a problem” under the game or write to <Email c={c} />. If you believe a child under 13 has made an account, tell us the player name and we will delete the account and everything in it.</p>
      <p>Read more in <a href="/play-safe">player rules and safety</a>.</p>
    </Doc>,
  ),
)

/* ---------- terms ---------- */

policies.get('/terms', (c) => {
  const { s } = c.var
  return c.html(
    <Doc c={c} title="Terms of use" updated>
      <p>These terms are an agreement between you and {who(c)} (“we”), who runs {s.site_name} (“the site”). By using the site you accept them, together with the <a href="/guidelines">content rules</a>, the <a href="/play-safe">player rules</a> and the <a href="/privacy">privacy policy</a>. If you do not agree, please do not use the site.</p>

      <h2>1. Who can use the site</h2>
      <p>Anyone may play without an account, but children under 13 should only do so with a parent. To have an account you must be at least 13, or older if your country sets a higher age for this. If you are under 18, a parent or guardian must agree to these terms for you. Games rated Mature 17+ are for people aged 17 and older.</p>

      <h2>2. Your account</h2>
      <p>Give a working email address, keep your password private, and have only one account. You are responsible for what happens under it. Tell us at once if someone else gets in. Do not pretend to be another person, and do not sell or lend your account.</p>

      <h2>3. Playing</h2>
      <p>You may play the games here for your own enjoyment. You may not:</p>
      <ul>
        <li>cheat on leaderboards, or fake plays, votes, reports or accounts</li>
        <li>use bots, scrapers or other automatic tools, or copy games in bulk</li>
        <li>break into, overload or test the security of the site or of other people’s accounts without our written permission</li>
        <li>click ads to make money for someone, or block, hide or change how ads are shown to other people</li>
        <li>copy, sell or re-publish a game unless its creator allows it</li>
        <li>use the site for anything illegal, or to harass anyone</li>
      </ul>

      <h2>4. Leaderboards</h2>
      <p>When you are logged in, your best scores are published under your player name. We and the game’s creator may correct, reset or remove scores at any time. Scores have no money value and win no prizes.</p>

      <h2>5. Games you publish</h2>
      <p>You keep ownership of your games. By uploading one, you give us permission to host, copy, display, run, resize, convert and promote it on and for the site, worldwide and without payment, for as long as it is published here. That permission ends when you delete the game, apart from backup copies that clear in the normal course, copies we must keep by law, and promotional material already made.</p>
      <p>You promise that:</p>
      <ul>
        <li>you made the game or have every right you need to publish it, including art, music, names and code that an AI tool produced for you</li>
        <li>it follows the <a href="/guidelines">content rules</a> and you have described it and rated its age truthfully</li>
        <li>everyone recognisable in it agreed to be there</li>
        <li>it does not harm players or their devices, collect their information, or carry your own ads</li>
      </ul>
      <p>If you publish the prompt you used, you allow others to read it and learn from it.</p>

      <h2>6. Advertising</h2>
      <p>We may show ads around and before games. Unless we agree otherwise in writing, that income is ours and pays for the free hosting.</p>

      <h2>7. Removing games and closing accounts</h2>
      <p>We may review, refuse, hide, re-rate or remove any game, score or account that breaks these terms or that we reasonably believe could harm people, break the law or put the site at risk. For serious cases, such as sexual content or anything involving children, we act without warning. We pass information to the police or to child protection services where the law requires it or someone is in danger.</p>
      <p>We tell creators why a game was removed, and you can ask for a second look by writing to <Email c={c} />. You can delete your account at any time from your dashboard.</p>

      <h2>8. Copyright and removal requests</h2>
      <p>If a game copies your work, see the <a href="/copyright">copyright page</a>. If the site shows an intimate image of you, use the <a href="/takedown">removal form</a>. Accounts that infringe repeatedly are closed. Do not send false reports: you may be responsible for the harm they cause.</p>

      <h2>9. Games come from other people</h2>
      <p>Games are made by independent creators. We do not write, check or stand behind everything in them, and opinions in them are not ours. If you have a problem with a creator, we may help, but we are not a party to it.</p>

      <h2>10. Health</h2>
      <p>Some games contain flashing lights that can cause seizures. Read <a href="/play-safe">player rules and safety</a> before you play.</p>

      <h2>11. No guarantees</h2>
      <p>The site and the games are provided “as is” and “as available”. We do not promise that they will always work, be free of errors or viruses, or suit your purpose, and as far as the law allows we give no warranties of any kind. We may change or close any part of the site. Keep your own copy of anything you upload.</p>

      <h2>12. Limits on our responsibility</h2>
      <p>As far as the law allows, we are not responsible for indirect, special or consequential losses, or for lost data, scores, saved games, profits or uploads. If we are responsible for something, the most we will owe you is the larger of what you paid us in the last twelve months and 100 US dollars. Nothing here limits responsibility that the law does not let us limit, such as for fraud, or for death or injury caused by negligence.</p>

      <h2>13. If your upload causes a claim</h2>
      <p>If someone makes a claim against us because of a game you published or because you broke these terms, you will cover our reasonable costs, as far as the law where you live allows.</p>

      <h2>14. Which law applies</h2>
      <p>These terms follow the law of {s.law_place || `the place where ${who(c)} is based`}, and disputes go to the courts there. If you are a consumer, you also keep every protection that the law of your own country gives you. Please write to us first. Most problems can be solved with a message.</p>

      <h2>15. Changes</h2>
      <p>We may update these terms. If a change is important, we will say so on the site before it takes effect. Using the site after that means you accept the new terms. If one part of these terms turns out to be invalid, the rest still applies.</p>

      <h2>16. Contact</h2>
      <p>Write to <Email c={c} />.</p>
    </Doc>,
  )
})

/* ---------- privacy ---------- */

const googleAds = (c: Ctx) => {
  const { s } = c.var
  return !!s.adsense_client || s.preroll === 'google' || s.preroll === 'vast' || s.banners === 'google'
}

policies.get('/privacy', (c) => {
  const { s, p } = c.var
  const google = googleAds(c)
  const pixels = [s.reddit_pixel && 'Reddit', s.meta_pixel && 'Meta (Facebook and Instagram)'].filter(Boolean)
  return c.html(
    <Doc c={c} title="Privacy policy" updated>
      <p><strong>In short:</strong> you can play without telling us anything about yourself. An account needs an email address and a player name. We never sell your details for money. {google ? 'Advertising companies use cookies to show ads.' : 'There are no outside advertising companies on the site today.'}</p>

      <h2>What we collect and why</h2>
      <div class="scroll"><table class="stack">
        <thead><tr><th>What</th><th>Why</th><th>How long we keep it</th></tr></thead>
        <tbody>
          <tr><td data-l="What">Plays, votes and page counts, not linked to your name</td><td data-l="Why">To rank games and see what works</td><td data-l="Kept">Daily totals for up to 13 months, overall totals for as long as the game is here</td></tr>
          <tr><td data-l="What">Your internet address, turned into a scrambled code</td><td data-l="Why">To stop spam, cheating and break-ins. We cannot turn the code back into your address.</td><td data-l="Kept">Up to one day, or three days with a report</td></tr>
          <tr><td data-l="What">Account: email, player name, scrambled password, and anything you add to your profile</td><td data-l="Why">To log you in, show your name on scores and games, and reach you about your account</td><td data-l="Kept">Until you delete the account</td></tr>
          <tr><td data-l="What">Your best scores, with the date</td><td data-l="Why">Leaderboards. These are public, with your player name.</td><td data-l="Kept">All-time bests until you remove them or delete the account, weekly bests for about a month</td></tr>
          <tr><td data-l="What">Games, covers, descriptions and prompts you upload</td><td data-l="Why">To publish them. These are public.</td><td data-l="Kept">Until you delete them</td></tr>
          <tr><td data-l="What">Favorites and votes made while logged in</td><td data-l="Why">To show them to you again</td><td data-l="Kept">Until you delete the account</td></tr>
          <tr><td data-l="What">Reports and removal requests, with any contact details you give</td><td data-l="Why">To act on them, answer you, and show that we followed the law</td><td data-l="Kept">Two years after they are closed, longer if the law requires it</td></tr>
          <tr><td data-l="What">Emails you send us</td><td data-l="Why">To answer you</td><td data-l="Kept">As long as needed to deal with them</td></tr>
        </tbody>
      </table></div>
      <p>Saved games stay in your own browser. We never receive them. We do not ask for your real name, address, phone number, location or payment details, and we do not make automatic decisions about you that have legal effects.</p>

      <h2>Cookies</h2>
      <p>We use a few small ones for logging in, votes and measuring our own adverts. The <a href="/cookies">cookie page</a> lists every one.</p>

      <h2>Advertising</h2>
      {google ? (
        <>
          <p>Advertising pays for the site. Third-party vendors, including Google, use cookies to serve ads based on your visits to this and other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on those visits.</p>
          <p>You can turn off personalised advertising in <a href="https://adssettings.google.com" rel="noopener">Google’s Ads Settings</a>, or for many other companies at <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a>. Google explains <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how it uses information from sites that use its services</a>. Visitors in the European Economic Area, the United Kingdom and Switzerland are asked for consent before personalised ads are shown.</p>
        </>
      ) : (
        <p>The promotions on this site are currently our own. If we start working with an advertising company, this page will say which one and what it collects.</p>
      )}
      {pixels.length > 0 && <p>If you come to us from an advert on {pixels.join(' or ')}, that company may be told that you visited, played, signed up or published a game, so we can measure the advert. This never happens for visitors whose device is set to a European time zone.</p>}

      <h2 id="signals">“Do not sell or share” and Do Not Track</h2>
      <p>Some US state laws treat showing you personalised ads as “selling” or “sharing” your information, even though no money changes hands for it. To opt out, turn on Global Privacy Control or Do Not Track in your browser. We honour both signals: {pixels.length > 0 ? 'advert measurement by other companies is switched off, and ' : ''}ad companies are asked for ads that are not based on your past browsing. You can also write to us.</p>

      <h2>Who else sees information</h2>
      <ul>
        <li><strong>Our hosting company,</strong> {p.kind === 'cloudflare' ? 'Cloudflare, ' : ''}which stores the site and handles its traffic, including internet addresses, on our behalf.</li>
        {p.config.resendKey && <li><strong>Resend,</strong> which delivers our emails, such as password links.</li>}
        {google && <li><strong>Google and its advertising partners,</strong> as described above.</li>}
        <li><strong>Public code libraries.</strong> Some games load standard code or fonts from them. They can see your internet address when that happens, as any website you visit can. Games themselves are sealed off from your account and blocked from sending information to other servers.</li>
        <li><strong>The police, courts and child protection services,</strong> when the law requires it or someone is in danger. We must report child sexual abuse material to the National Center for Missing &amp; Exploited Children.</li>
        <li><strong>A new owner,</strong> if the site is ever sold. This policy would still protect what we already have.</li>
      </ul>
      <p>We do not sell or rent your email address or any other personal details.</p>

      <h2>Children</h2>
      <p>The site is not directed at children under 13, and we do not knowingly collect their personal information. If you think a child under 13 has made an account, write to us and we will delete it. We do not knowingly sell or share the information of anyone under 16.</p>

      <h2>Your rights</h2>
      <p>Wherever you live, you can ask us to show you the information we hold about you, correct it, delete it, send you a copy, or stop using it in a certain way. You can delete your account, games and scores yourself from your <a href="/dashboard">dashboard</a>. For anything else, write to <Email c={c} />. We answer within 30 days, and we never treat you worse for asking. If we say no, we will tell you why and you can ask us to look again.</p>
      <p>If you live in Europe or the United Kingdom, the legal reasons we rely on are: carrying out our agreement with you (your account and uploads), our legitimate interest in a safe, working site (abuse checks and totals), your consent (personalised ads), and legal duties (removal requests). You can also complain to your local data protection authority.</p>

      <h2>Where it is kept and how it is protected</h2>
      <p>Information is stored with our hosting company and may be processed in the United States and other countries. Connections are encrypted, passwords are scrambled so that nobody can read them, including us, and games are kept apart from accounts. No system is perfect. If a security problem ever puts your information at risk, we will tell you and the authorities as the law requires.</p>

      <h2>Changes and contact</h2>
      <p>If we change this policy in an important way, we will say so on the site first. The date at the top shows the latest version. Questions go to <Email c={c} />.</p>
    </Doc>,
  )
})

policies.get('/cookies', (c) => {
  const { s } = c.var
  const google = googleAds(c)
  return c.html(
    <Doc c={c} title="Cookies" updated description="Every cookie and browser storage item this site uses, and what it is for.">
      <p>A cookie is a small note that a website leaves in your browser. These are all the ones we set.</p>
      <div class="scroll"><table class="stack">
        <thead><tr><th>Name</th><th>What it does</th><th>Lasts</th></tr></thead>
        <tbody>
          <tr><td data-l="Name"><code>session</code></td><td data-l="Purpose">Keeps you logged in. Only set when you log in.</td><td data-l="Lasts">{SESSION_DAYS} days</td></tr>
          <tr><td data-l="Name"><code>did</code></td><td data-l="Purpose">Remembers that this browser has voted, so each person votes once. Only set when you vote without an account.</td><td data-l="Lasts">13 months</td></tr>
          <tr><td data-l="Name"><code>src</code></td><td data-l="Purpose">Remembers which of our own adverts you came from. Only set when you arrive from one.</td><td data-l="Lasts">30 days</td></tr>
          <tr><td data-l="Name"><code>fresh</code></td><td data-l="Purpose">Marks that you have just signed up, so an advert can be counted as working.</td><td data-l="Lasts">2 minutes</td></tr>
        </tbody>
      </table></div>
      <h2>Kept in your browser, never sent to us</h2>
      <p>Your saved games, recently played games, votes, the advert you came from, a score you have not saved to an account yet, and whether you confirmed that you are 17 or older. Clearing your browser’s data for this site removes them.</p>
      <h2>Set by others</h2>
      {google || s.reddit_pixel || s.meta_pixel ? (
        <p>{google && <>Google and its partners set cookies to choose ads, limit how often you see them and measure them. Google lists them on its <a href="https://policies.google.com/technologies/cookies" rel="noopener">cookie page</a>. </>}{(s.reddit_pixel || s.meta_pixel) && <>If you arrive from one of our adverts on {[s.reddit_pixel && 'Reddit', s.meta_pixel && 'Facebook or Instagram'].filter(Boolean).join(' or ')}, that company may set cookies to measure it. </>}Our hosting company may set a short-lived security cookie.</p>
      ) : (
        <p>No advertising company sets cookies here today. Our hosting company may set a short-lived security cookie.</p>
      )}
      <h2>Saying no</h2>
      <p>You can block or delete cookies in your browser’s settings. Games still work, but you will not stay logged in. Turning on Global Privacy Control or Do Not Track in your browser switches off advert tracking, as the <a href="/privacy#signals">privacy policy</a> explains.</p>
    </Doc>,
  )
})

/* ---------- copyright ---------- */

policies.get('/copyright', (c) =>
  c.html(
    <Doc c={c} title="Copyright" updated>
      <p>Games here are uploaded by their creators. If one uses your work without permission, we will take it down. This page follows the US Digital Millennium Copyright Act (DMCA), and we apply it to everyone, wherever they live.</p>
      <h2>Send a notice</h2>
      <p>{c.var.s.dmca_agent ? <>Send it to our copyright agent:</> : <>Write to <Email c={c} /></>}</p>
      {c.var.s.dmca_agent && <p class="pre">{c.var.s.dmca_agent}</p>}
      <p>Please include:</p>
      <ol>
        <li>Your name, address, phone number and email</li>
        <li>What work of yours was copied</li>
        <li>The address of the game on this site</li>
        <li>The sentence: “I have a good faith belief that the use of the material is not authorized by the copyright owner, its agent, or the law.”</li>
        <li>The sentence: “The information in this notice is accurate, and under penalty of perjury, I am the owner or authorized to act for the owner.”</li>
        <li>Your signature. Typing your full name is fine.</li>
      </ol>
      <p>We pass your notice to the creator, so that they can answer it.</p>
      <h2>If your game was taken down by mistake</h2>
      <p>Reply to the takedown message with the game’s address, why you believe it was a mistake, your name, address, phone number and email, a statement under penalty of perjury that you believe the removal was an error, your consent to the jurisdiction of your local federal court (or, outside the United States, of any district where we can be found) and to being served by the person who complained, and your signature. We pass it on, and put the game back after 10 to 14 business days unless the person who complained goes to court.</p>
      <h2>Repeat infringers</h2>
      <p>We close the accounts of people who infringe repeatedly. Two valid notices are normally enough.</p>
      <h2>Trademarks and fan games</h2>
      <p>Names, logos and characters can be protected even when the art is new. A game starring somebody else’s character needs that owner’s permission. Owners can use the same address to tell us.</p>
      <p>False notices are against the law, and the person sending one can be made to pay for the harm it causes.</p>
    </Doc>,
  ),
)

/* ---------- removal requests ---------- */

const KINDS: [Reason, string][] = [
  ['intimate', 'A nude or sexual picture or video of a real person, shared without their consent. AI fakes count.'],
  ['child', 'Sexual content involving someone under 18, or that harms a child'],
  ['sexual', 'Other nudity or pornography'],
  ['hate', 'A threat, bullying, hate, or someone’s private information'],
  ['illegal', 'Something else that is illegal'],
]

const TakedownPage = ({ c, error, f = {} }: { c: Ctx; error?: string; f?: Record<string, string> }) => (
  <Doc c={c} title="Ask us to remove something" description={`Report intimate images, abuse or illegal content. No account needed. Intimate images are removed within ${LEGAL_HOURS} hours.`}>
    <p><strong>If this site shows an intimate picture or video of you that you did not agree to, we will remove it within {LEGAL_HOURS} hours of a valid request.</strong> That covers real pictures and ones made or changed with AI. We also remove the exact copies we know about. You do not need an account, and it costs nothing.</p>
    <p>You can ask for yourself, or for someone who has asked you to act for them, such as your child. You can also use this form to report anything else that is abusive or illegal. For a game that copies your work, use the <a href="/copyright">copyright page</a>.</p>
    {error && <p class="notice notice--bad" role="alert">{error}</p>}
    <form method="post" action="/takedown" class="takedown">
      <fieldset>
        <legend>What is it?</legend>
        {KINDS.map(([k, label]) => <label class="choice"><input type="radio" name="kind" value={k} required checked={f.kind === k} />{label}</label>)}
      </fieldset>
      <label class="field"><span>Where is it?</span><textarea name="links" rows={2} maxlength={2000} required placeholder={`${c.var.origin}/game/…`}>{f.links}</textarea><small>Paste the address of the game’s page. For more than one, put each on its own line.</small></label>
      <label class="field"><span>What should we look for?</span><textarea name="detail" rows={3} maxlength={2000} placeholder="For example: the picture on the second level">{f.detail}</textarea><small>Describe it in words. Please do not send us the picture itself.</small></label>
      <div class="field-row">
        <label class="field"><span>Your name</span><input name="name" maxlength={120} autocomplete="name" value={f.name} /><small>Typing it here is your signature. Needed for intimate images.</small></label>
        <label class="field"><span>Your email</span><input name="email" type="email" maxlength={200} autocomplete="email" value={f.email} /><small>So we can tell you the result. Needed for intimate images. We do not pass it to the creator.</small></label>
      </div>
      <label class="choice"><input type="checkbox" name="faith" value="yes" required checked={f.faith === 'yes'} />I honestly believe that this content was published without consent or is against the law or the content rules, and that what I have written here is true.</label>
      <button class="btn btn--ticket btn--lg">Send the request</button>
    </form>
    <h2>What happens next</h2>
    <ol>
      <li>You get a reference number straight away.</li>
      <li>A person looks at the request. Intimate images and anything involving children come before everything else.</li>
      <li>We remove what breaks the rules, block exact copies from being uploaded again, and email you the result if you left an address.</li>
    </ol>
    {c.var.s.contact_email && <p>If you prefer email, write to <Email c={c} /> with the same details.</p>}
    <h2>More help</h2>
    <ul>
      <li><a href="https://takeitdown.ncmec.org" rel="noopener">Take It Down</a> helps remove intimate pictures of people who were under 18 from many sites at once. It is free and you can stay anonymous.</li>
      <li><a href="https://stopncii.org" rel="noopener">StopNCII.org</a> does the same for adults.</li>
      <li><a href="https://report.cybertip.org" rel="noopener">CyberTipline</a> takes reports of child sexual abuse, also by phone at 1-800-843-5678.</li>
      <li>If this site did not remove an intimate image within {LEGAL_HOURS} hours of a valid request, you can tell the US Federal Trade Commission at <a href="https://takeitdown.ftc.gov" rel="noopener">takeitdown.ftc.gov</a>.</li>
      <li>If someone is in danger right now, call your local emergency number.</li>
    </ul>
  </Doc>
)

policies.get('/takedown', (c) => c.html(<TakedownPage c={c} f={{ kind: c.req.query('kind') ?? '', links: c.req.query('game') ? `${c.var.origin}/game/${cleanText(c.req.query('game'), 80)}` : '' }} />))

policies.post('/takedown', async (c) => {
  const { p, visitor, origin } = c.var
  const body = await c.req.parseBody()
  const f = {
    kind: String(body.kind ?? ''), links: cleanText(body.links, 2000, true), detail: cleanText(body.detail, 2000, true),
    name: cleanText(body.name, 120), email: cleanText(body.email, 200), faith: String(body.faith ?? ''),
  }
  const fail = (error: string, status: 400 | 429 = 400) => c.html(<TakedownPage c={c} f={f} error={error} />, status)
  const kind = KINDS.find(([k]) => k === f.kind)?.[0]
  if (!kind) return fail('Choose what kind of content it is.')
  if (!f.links) return fail('Tell us where it is, so that we can find it.')
  if (f.faith !== 'yes') return fail('Please confirm the statement above the button.')
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) return fail('Check the email address. It does not look complete.')
  if (kind === 'intimate' && (!f.name || !f.email)) return fail('For intimate images the law asks for your name as a signature and a way to reach you. Please fill in both.')
  if (!(await allow(p.db, `takedown:${visitor}`, 10, 3600))) return fail(`You have sent several requests. If there is more, please write to ${c.var.s.contact_email || 'us'}.`, 429)

  const slugs = [...new Set([...f.links.matchAll(/\/game\/([a-z0-9-]{1,80})/gi)].map((m) => m[1].toLowerCase()))].slice(0, 10)
  const games = (await Promise.all(slugs.map((slug) => gameBySlug(p.db, slug)))).filter((g) => g !== null)
  const id = randomId()
  const urgent = URGENT.has(kind)
  // One request can name several games. Each gets its own line in the owner's list, with the same reference.
  const rows = games.length ? games : [null]
  await p.db.batch(
    rows.map((g, i) =>
      p.db
        .prepare('INSERT INTO reports (id, game_id, reason, detail, contact, name, url, visitor, urgent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(i ? `${id}-${i}` : id, g?.id ?? '', kind, f.detail, f.email, f.name, f.links, visitor, urgent ? 1 : 0, now()),
    ),
  )
  if (urgent) for (const g of games) await hideIfManyAgree(p, g)
  p.waitUntil(alertOwner(c, kind, games.map((g) => g.title).join(', ') || f.links.slice(0, 200), id))
  return c.html(
    <Doc c={c} title="We have your request">
      <p>Your reference number is <strong class="bigref">{reference(id)}</strong>. Please write it down.</p>
      <p>{urgent ? `This goes to the front of the line. Intimate images are removed within ${LEGAL_HOURS} hours of a valid request.` : 'We look at every request, usually within a few days.'} {f.email ? `We will write to ${f.email} with the result.` : 'You did not leave an email address, so check back on the page to see whether it is gone.'}</p>
      {games.length === 0 && <p class="notice">We could not match the address you gave to a game here. We will still look into it. If you can, <a href="/takedown">send the exact address</a>, which starts with {origin}/game/</p>}
      <p>Questions? Write to <Email c={c} /> and mention the reference number.</p>
      <p><a class="btn" href="/">Back to the games</a></p>
    </Doc>,
  )
})
