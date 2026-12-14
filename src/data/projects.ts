// The project pages at /projects/<id>. Add a project here, put its screenshots in
// public/projects/<id>/, and link to it from the CV with `page: '<id>'` in src/data/resume.ts.

import type { ProjectPage } from '../types/project'

export const projects: ProjectPage[] = [
  {
    id: 'spicy-rummy',
    name: 'Spicy Rummy',
    kind: 'game',
    tagline: '13-card Indian rummy in the browser, against bots or with friends online.',
    summary: [
      'A web version of my own 13-card Indian rummy variant. Play against easy, medium or hard bots, or create a room and share the link with friends. Online rooms can mix people and bots.',
      'Free to play and always will be: no real money, no betting, no prizes, no in-app purchases. I built it as a system-design learning project, and the full rulebook, architecture notes and a code walkthrough are in the repository.',
    ],
    features: [
      'Deals format (1, 3, 5 or 7 deals) for 2 to 6 players, with a written rulebook of 30 rules and house-rule settings.',
      'Bots at three levels, named after Indian spices: milder spices for easier bots.',
      'Online rooms by link or 4-letter code; people and bots in any mix; reconnects pick up where you left off.',
      'Drag cards into groups, labelled live as pure sequence, impure sequence, set or London; Auto-arrange finds the best grouping.',
      'Hints that only step in for sure mistakes, such as throwing a joker or breaking a pure sequence.',
      'Undo a discard, a full game log, keyboard play for everything, sound effects, and a layout that works on phones.',
    ],
    engineering: [
      'A pure TypeScript rules engine (no React, no DOM) that is the single reducer for the browser, the bots and the server.',
      'Event-sourced: every game is a seed plus a log of actions, which gives undo, saved games, replays and server recovery for free.',
      'Hidden information is enforced in one place: each player, bot and network message only ever sees a per-seat view.',
      'An exact hand solver shared by the hard bot, Auto-arrange and the end-of-deal scoring.',
      'Node and WebSocket game server on Fly.io: rooms, seat tokens, rate limits, and rooms saved to disk.',
      'Hundreds of unit tests (Vitest, with property-based tests) plus Playwright browser tests for drag and drop, keyboard, phones and online play.',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Node.js', 'WebSockets', 'Fly.io', 'Vitest', 'Playwright'],
    screenshots: [
      { src: '/projects/spicy-rummy/game.webp', alt: 'A three-player rummy table: two spice-named bots, the stock and open pile, and the player\'s hand with an impure sequence grouped', caption: 'A deal against two bots, with a group formed and the game log alongside.' },
      { src: '/projects/spicy-rummy/game-phone.webp', alt: 'The same game on a phone screen', caption: 'On a phone.', phone: true },
      { src: '/projects/spicy-rummy/setup.webp', alt: 'The start screen: players, number of deals, house rules, bot level, and online rooms', caption: 'Choose players, deals, house rules and bot level, or create a room for friends.' },
    ],
    links: { live: 'https://rummy.sachinkiranshah.com', source: 'https://github.com/sachinksha/spicy-rummy' },
    role: 'Designed and built by me.',
    licence: 'Open source (GPL-3.0)',
    statsApp: 'spicy-rummy',
  },
  {
    id: 'ludo',
    name: 'Ludo',
    kind: 'game',
    tagline: 'Classic Ludo in the browser, against bots with their own playing styles or with friends by invite link.',
    summary: [
      'Ludo for 2 or 4 players. Every seat can be you, a friend on the same device, a bot, or a friend online.',
      'No login, no accounts. Open it and play; online games need only a name and an invite link.',
    ],
    features: [
      'Bots with personalities: each bot gets a playing style every game (hunter, guardian, racer or balanced).',
      'Online play by invite link, browser to browser, with no game server.',
      'A move trail that shows the squares each piece just passed, so you can follow what bots and friends did.',
      'A house rule from childhood games: roll all your sixes first, then use the banked dice in the order you choose.',
      'Five sound styles (Tabla, Classic, Bansuri, Sitar, Santoor), light and dark themes, pause, and optional undo.',
      'Refreshing the page keeps your game.',
    ],
    engineering: [
      'Peer-to-peer online play over WebRTC data channels; the host\'s browser runs the game, and a small serverless function hands out TURN relay credentials.',
      'A pure rules engine with bots that plan the order of banked dice with a short look-ahead.',
      'State in Zustand stores; the game loop and its timing tested with simulated full games.',
      'Hosted on Cloudflare Pages as a static site.',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Zustand', 'WebRTC', 'Cloudflare Pages', 'Vitest'],
    screenshots: [
      { src: '/projects/ludo/game.webp', alt: 'A four-player Ludo board with three bots, each labelled with its playing style, and a move trail on the board', caption: 'Against three bots, each with its own style. The faint line traces the last move.' },
      { src: '/projects/ludo/game-phone.webp', alt: 'The Ludo board on a phone screen', caption: 'On a phone.', phone: true },
      { src: '/projects/ludo/setup.webp', alt: 'The start screen: on this device or online, 2 or 4 players, and each seat as you, a friend or a bot', caption: 'Set up a game on one device or online.' },
    ],
    links: { live: 'https://ludo.sachinkiranshah.com/' },
    role: 'Designed and built by me.',
    licence: 'Closed source',
    statsApp: 'ludo',
  },
  {
    id: 'star-hop',
    name: 'Star Hop',
    kind: 'game',
    tagline: 'A marble race for 2 to 6 players, with shortcuts across the stars and through the centre.',
    summary: [
      'Star Hop belongs to the family of marble-and-die race games descended from Pachisi. Bring your four marbles out of base, race them round the six-armed board, take shortcuts across the stars and through the centre, bump opponents back to base, and get all four home first.',
      'Play on one device against bots and friends, in teams, or online with an invite link.',
    ],
    features: [
      '2 to 6 players, every one for themselves or in teams (2 teams of 2 or 3, or 3 teams of 2).',
      'Shortcuts: from a star, a marble can cross the centre to any star, so one roll can offer a dozen destinations, each numbered on the board with its path previewed.',
      'Big numbered move buttons on phones, and full keyboard play on desktop.',
      'Bots with playing styles, which understand the house rules and plan banked dice.',
      'Online play by invite link, sound styles, light and dark themes, pause and optional undo.',
    ],
    engineering: [
      'Built on the architecture of my Ludo game: a pure rules engine, Zustand stores and WebRTC online play.',
      'Move generation that lists every legal destination of a roll with its path (blocking, hops, the centre), shown on hover or focus.',
      'Touch input that forgives near-misses: a tap goes to the nearest movable piece unless two are about equally close.',
      'Hosted on Cloudflare Pages as a static site.',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Zustand', 'WebRTC', 'Cloudflare Pages', 'Vitest'],
    screenshots: [
      { src: '/projects/star-hop/game.webp', alt: 'The six-armed Star Hop board with four players, marbles on the track and one in the centre', caption: 'Four players racing; the centre and the stars are the shortcuts.' },
      { src: '/projects/star-hop/game-phone.webp', alt: 'The Star Hop board on a phone screen', caption: 'On a phone.', phone: true },
      { src: '/projects/star-hop/setup.webp', alt: 'The start screen: number of players, teams, and seats placed round a small picture of the board', caption: 'Seats are set up round a picture of the board, teams included.' },
    ],
    links: { live: 'https://starhop.sachinkiranshah.com/' },
    role: 'Designed and built by me.',
    licence: 'Closed source',
    statsApp: 'star-hop',
  },
]

export const projectById = (id: string): ProjectPage | undefined => projects.find((p) => p.id === id)
