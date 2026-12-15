// One page per project at /projects/<id>. The data lives in src/data/projects.ts; the build also
// writes a static HTML file per page (vite.config.ts) so shared links get the right title and preview.

export interface Screenshot {
  /** Path under public/, e.g. "/projects/ludo/game.webp". */
  src: string
  /** What the picture shows, for screen readers and when it fails to load. */
  alt: string
  caption?: string
  /** A phone-sized shot: shown narrower, beside the others. */
  phone?: boolean
}

export interface ProjectPage {
  /** The URL slug: /projects/<id>. Matches the game's id in game-telemetry where there is one. */
  id: string
  name: string
  kind: 'game' | 'tool' | 'website' | 'writing'
  /** One line: what it is. Also the page's description in link previews. */
  tagline: string
  /** A short description, one paragraph per entry. */
  summary: string[]
  /** What a player or user gets. */
  features: string[]
  /** How it's built: the points an engineer or interviewer would ask about. */
  engineering: string[]
  tech: string[]
  screenshots: Screenshot[]
  links: {
    /** Where to use it. */
    live?: string
    source?: string
    store?: string
  }
  /** "Designed and built by me", or for client sites e.g. "Built and maintained by me for …". */
  role: string
  /** e.g. "Open source (GPL-3.0)" or "Closed source". */
  licence?: string
  /** The app's id in game-telemetry, to show live play numbers. */
  statsApp?: string
  /** false hides "Support the developer" (FolioPulse; client websites never show it). */
  support?: boolean
}
