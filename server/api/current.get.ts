import type { CurrentResponse } from '#shared/types/readings'

const MINUTE = 60_000

// A phone and a wall display share one upstream request every few seconds.
const loadCurrent = defineCachedFunction(
	async (channelId: string): Promise<Omit<CurrentResponse, 'serverNow'>> => {
		const { channel, readings } = await fetchFeed({ results: 20 })
		const intervalMs = typicalInterval(readings)
		const temperature = readings.findLast(r => r.temperature !== null)
		const humidity = readings.findLast(r => r.humidity !== null)
		const times = [temperature, humidity].filter(r => r !== undefined).map(r => r.at)
		return {
			name: channel.name?.trim() || '',
			channelId,
			temperature: temperature?.temperature ?? null,
			humidity: humidity?.humidity ?? null,
			at: times.length ? Math.min(...times) : null,
			intervalMs,
			staleAfterMs: Math.max(3 * (intervalMs ?? 5 * MINUTE), 2 * MINUTE)
		}
	},
	{ name: 'room-current', maxAge: 10, swr: false, getKey: (channelId: string) => channelId }
)

export default defineEventHandler(async (): Promise<CurrentResponse> => {
	return { ...(await loadCurrent(getChannelId())), serverNow: Date.now() }
})
