// What to try as each person: [name, what to look for, page, extra buttons]
export const THINGS = {
  visitor: {
    title: 'You just found the site',
    intro: 'No account, no idea what this is. Does it make sense within a few seconds?',
    list: [
      ['Play a game', 'Press Play. A short break runs first, which is where a paid ad goes on the live site. Then the game starts.', '/game/skyline-stack'],
      ['Set a score without an account', 'Finish a round, then look under the game. Your score waits there until you make an account.', '/game/skyline-stack'],
      ['Make an account', 'Any made-up email works here. Your waiting score should go up on the board by itself.', '/signup?next=/game/skyline-stack'],
      ['Find a game', 'Search for “golf”, or pick a category from the menu.', '/search?q=golf'],
      ['Open a 17+ game', 'It asks your age once. This sample game has made-up drugs and violence, which your rules allow.', '/game/back-alley-boss'],
      ['Ask for something to be removed', 'The form the law requires. It works without an account and gives a reference number.', '/takedown', { as: 'owner' }],
      ['Read the rules', 'Content rules, privacy, terms and the rest are linked at the bottom of every page.', '/guidelines'],
    ],
  },
  player: {
    title: 'You are SamPlays, a player',
    intro: 'Sam has a free account and wants to be on the leaderboards.',
    list: [
      ['Get on a leaderboard', 'Drop at least one floor, then miss. Your score appears on the board by itself.', '/game/skyline-stack'],
      ['Look at all the leaderboards', 'The best player of the week in every game, and Sam’s own scores.', '/leaderboards'],
      ['Like and save a game', 'Press the thumb and the heart under the game, then open Favorites.', '/game/night-overpass'],
      ['Report a game', 'Press Report under the game and pick a reason. Then switch to Owner to see it arrive.', '/game/pop-rush', { as: 'owner' }],
      ['Change Sam’s profile', 'Add a line about Sam, then look at the public page.', '/dashboard'],
      ['Try it at phone size', 'Pick Phone at the top. Games that need a keyboard get buttons on the screen.', '/game/chimney-fox'],
    ],
  },
  creator: {
    title: 'You are MayaMakes, a creator',
    intro: 'Maya makes games with AI. Two of hers are live and one is waiting for you to approve it.',
    list: [
      ['Upload a game', 'Copy the sample, paste it into the box, and press “Test this code”. Then fill in the details and publish.', '/upload', { copy: 'sample' }],
      ['Upload a game that does not work', 'This one has a file missing and a mistake in it. See what the site tells its creator, and press “Copy the fix for your AI”.', '/upload', { copy: 'broken' }],
      ['Upload a React game', 'Paste the whole chat reply. The site turns it into a web page. Play one round, and it reads the score off the screen.', '/upload', { copy: 'react' }],
      ['Try to break the rules', 'Upload the sample again with a word like “porn” in the title. The site should refuse it.', '/upload', { copy: 'sample' }],
      ['See how her games are doing', 'Plays, likes, scores and the state of each game.', '/dashboard'],
      ['Take a score off her board', 'Creators can remove a score that looks like cheating. Use Remove beside a name.', '/game/pop-rush'],
      ['Look at her public page', 'What players see when they click her name.', '/by/MayaMakes'],
    ],
  },
  owner: {
    title: 'You are the owner',
    intro: 'Only you can see these pages. Two games and two reports are waiting for you.',
    list: [
      ['Approve or refuse the waiting games', 'Test play each one. The casino game was flagged by the word check so that you look twice.', '/admin/review'],
      ['Deal with the reports', 'Urgent ones come first with a clock. You can dismiss a report or take the game down.', '/admin/reports'],
      ['Change the site’s name and rules', 'Name, tagline, who may upload, and your contact details for the legal pages.', '/admin/settings'],
      ['Look at the ad settings', 'Where the code from Google or another network goes. Paid ads stay off in this sandbox.', '/admin/ads'],
      ['Pick the featured games', 'Featured games get the big spots on the home page. You can also hide a game here.', '/admin/games'],
      ['Trust or ban someone', 'Trusted creators publish without waiting for you.', '/admin/people'],
      ['See what a campaign brought in', 'Made-up numbers here. The live site fills this in from the links in your ads.', '/admin/campaigns'],
    ],
  },
}
