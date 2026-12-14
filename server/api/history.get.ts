import type { HistoryResponse, RangeKey } from '#shared/types/readings'
import { RANGES, isRangeKey } from '#shared/utils/ranges'

const MINUTE = 60_000

async function loadHistory(range: RangeKey, channelId: string): Promise<HistoryResponse> {
	const { spanMs, bucketMs, isAveraged } = RANGES[range]
	const end = Date.now()
	const start = end - spanMs
	const all = isAveraged
		? await loadHourlyAverages(channelId, start, end)
		: (await fetchFeed({ minutes: spanMs / MINUTE })).readings
	const raw = all.filter(r => r.at >= start && r.at <= end)
	const readings = bucketReadings(raw, bucketMs, start)
	const spoken = isAveraged ? readings : raw
	return {
		range,
		start,
		end,
		gapMs: Math.max((isAveraged ? 1.6 : 3) * bucketMs, 4 * (typicalInterval(raw) ?? 0)),
		readings,
		temperature: findExtremes(spoken, 'temperature'),
		humidity: findExtremes(spoken, 'humidity')
	}
}

// maxAge is fixed per cached function, so each range gets its own.
const loaders = Object.fromEntries(
	Object.entries(RANGES).map(([range, { cacheSeconds }]) => [
		range,
		defineCachedFunction((channelId: string) => loadHistory(range as RangeKey, channelId), {
			name: `room-history-${range}`,
			maxAge: cacheSeconds,
			swr: false,
			getKey: (channelId: string) => channelId
		})
	])
) as Record<RangeKey, (channelId: string) => Promise<HistoryResponse>>

export default defineEventHandler(event => {
	const { range } = getQuery(event)
	if (!isRangeKey(range)) throw createError({ statusCode: 400, statusMessage: 'Unknown range' })
	return loaders[range](getChannelId())
})
