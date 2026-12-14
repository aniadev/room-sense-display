import type { RangeKey } from '../types/readings'

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

interface RangeSpec {
	spanMs: number
	bucketMs: number
	/** Built from hourly averages, because the raw entries of such a span are too many to load. */
	isAveraged?: boolean
	/** How long the server reuses an answer, in seconds. */
	cacheSeconds: number
	/** How often an open screen asks again. */
	pollMs: number
}

export const RANGES: Record<RangeKey, RangeSpec> = {
	live: { spanMs: 15 * MINUTE, bucketMs: 15_000, cacheSeconds: 10, pollMs: 15_000 },
	'1h': { spanMs: HOUR, bucketMs: MINUTE, cacheSeconds: 30, pollMs: 60_000 },
	'6h': { spanMs: 6 * HOUR, bucketMs: 5 * MINUTE, cacheSeconds: 60, pollMs: 2 * MINUTE },
	'1d': { spanMs: DAY, bucketMs: 20 * MINUTE, cacheSeconds: 120, pollMs: 5 * MINUTE },
	'1w': { spanMs: 7 * DAY, bucketMs: HOUR, isAveraged: true, cacheSeconds: 600, pollMs: 15 * MINUTE },
	'1m': { spanMs: 30 * DAY, bucketMs: DAY, isAveraged: true, cacheSeconds: 900, pollMs: 30 * MINUTE }
}

export const RANGE_KEYS = Object.keys(RANGES) as RangeKey[]

export function isRangeKey(value: unknown): value is RangeKey {
	return typeof value === 'string' && Object.hasOwn(RANGES, value)
}
