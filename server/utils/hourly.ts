import type { Reading } from '#shared/types/readings'

const HOUR = 3_600_000
const DAY = 24 * HOUR
const PARALLEL_REQUESTS = 4

const toQueryTime = (at: number) => new Date(at).toISOString().slice(0, 19).replace('T', ' ')

async function fetchHours(start: number, end: number) {
	const { readings } = await fetchFeed({ start: toQueryTime(start), end: toQueryTime(end), average: 60 })
	return readings
}

/** A finished day no longer changes, so it is asked for once. */
const loadFinishedDay = defineCachedFunction(
	(_channelId: string, dayStart: number) => fetchHours(dayStart, dayStart + DAY - 1000),
	{
		name: 'room-finished-day',
		maxAge: (35 * DAY) / 1000,
		swr: false,
		getKey: (channelId: string, dayStart: number) => `${channelId}-${dayStart}`
	}
)

/**
 * Hourly averages for a long span, one UTC day per request.
 *
 * ThingSpeak reads at most 8,000 raw entries per request, also when it averages them, and silently
 * drops the older ones: "days=7&average=60" on a 20-second channel returns under two days. One day
 * stays below the limit for any channel that updates no faster than every 11 seconds.
 */
export async function loadHourlyAverages(channelId: string, start: number, end: number): Promise<Reading[]> {
	const days: number[] = []
	for (let day = Math.floor(start / DAY) * DAY; day < end; day += DAY) days.push(day)

	const results: Reading[][] = new Array(days.length)
	let next = 0
	async function work() {
		while (next < days.length) {
			const index = next++
			const day = days[index]!
			// An hour of slack lets late entries arrive before a day is stored as finished.
			const isFinished = day + DAY + HOUR < end
			results[index] = isFinished
				? await loadFinishedDay(channelId, day)
				: await fetchHours(day, Math.min(day + DAY - 1000, end))
		}
	}
	await Promise.all(Array.from({ length: PARALLEL_REQUESTS }, work))
	return results.flat()
}
