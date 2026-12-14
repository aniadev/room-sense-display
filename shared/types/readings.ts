export type RangeKey = 'live' | '1h' | '6h' | '1d' | '1w' | '1m'

/** One point in time. A value is null when the sensor sent nothing usable for it. */
export interface Reading {
	at: number
	temperature: number | null
	humidity: number | null
}

export interface CurrentResponse {
	name: string
	channelId: string
	/** Latest usable value of each measure; they can come from different entries. */
	temperature: number | null
	humidity: number | null
	/** Time of the older of the two values, so one dead probe cannot pass as current. */
	at: number | null
	/** Typical time between entries. */
	intervalMs: number | null
	/** A reading older than this is no longer treated as current. */
	staleAfterMs: number
	serverNow: number
}

export interface Extreme {
	at: number
	value: number
}

export interface Extremes {
	high: Extreme
	low: Extreme
}

export interface HistoryResponse {
	range: RangeKey
	start: number
	end: number
	/** Two readings further apart than this are not joined: the sensor was silent. */
	gapMs: number
	readings: Reading[]
	/** Taken from raw entries on short ranges, and from hourly or daily averages on 1w and 1m. */
	temperature: Extremes | null
	humidity: Extremes | null
}
