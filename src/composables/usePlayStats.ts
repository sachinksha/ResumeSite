import { onMounted, ref } from 'vue'

/** The shared analytics collector for the author's games (github.com/sachinksha/game-telemetry). */
const STATS_URL = 'https://game-telemetry.game-telemetry.workers.dev/v1/stats'

export type PlayStats = { games: number; players: number; countries: number }

const cache = new Map<string, Promise<PlayStats | null>>()

function load(app: string): Promise<PlayStats | null> {
  let pending = cache.get(app)
  if (!pending) {
    pending = fetch(`${STATS_URL}?app=${encodeURIComponent(app)}`)
      .then(r => (r.ok ? (r.json() as Promise<PlayStats>) : null))
      .catch(() => null)
    cache.set(app, pending)
  }
  return pending
}

/** Live play numbers for a game, or null (unknown app, no games yet, or offline). */
export function usePlayStats(app: () => string | undefined) {
  const stats = ref<PlayStats | null>(null)
  onMounted(async () => {
    const id = app()
    if (!id) return
    const result = await load(id)
    stats.value = result && result.games > 0 ? result : null
  })
  return stats
}

/** "1,204 games played by players in 14 countries" */
export function describeStats(s: PlayStats): string {
  const games = `${s.games.toLocaleString('en-US')} game${s.games === 1 ? '' : 's'} played`
  return s.countries > 1 ? `${games} by players in ${s.countries} countries` : games
}
