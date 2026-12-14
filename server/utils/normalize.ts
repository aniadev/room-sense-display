import type { Extremes, Reading } from '../../shared/types/readings'

export interface ThingSpeakChannel {
	id: number
	name?: string
	[field: `field${number}`]: string | undefined
}

export interface ThingSpeakFeed {
	created_at: string
	[field: `field${number}`]: string | null | undefined
}

export interface FieldMap {
	temperature: number
	humidity: number
}

const FIELD_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8]

/** Explicit settings win, then the field names set on the channel, then field1 and field2. */
export function resolveFields(channel: ThingSpeakChannel, configured: Partial<FieldMap> = {}): FieldMap {
	const named = (pattern: RegExp) => FIELD_NUMBERS.find(n => pattern.test((channel[`field${n}`] ?? '').normalize('NFC')))
	return {
		temperature: configured.temperature || named(/temp|nhiệt/i) || 1,
		humidity: configured.humidity || named(/hum|ẩm/i) || 2
	}
}

function parseWithin(raw: string | null | undefined, isPlausible: (value: number) => boolean) {
	if (raw == null || raw.trim() === '') return null
	const value = Number(raw)
	return Number.isFinite(value) && isPlausible(value) ? value : null
}

/** Keeps entries with at least one usable value, oldest first. */
export function toReadings(feeds: ThingSpeakFeed[], fields: FieldMap): Reading[] {
	return feeds
		.map(feed => {
			// 0% humidity does not occur in a room: it is a failed sensor read, or ThingSpeak averaging NaN as 0.
			const humidity = parseWithin(feed[`field${fields.humidity}`], v => v > 0 && v <= 100)
			const temperature = parseWithin(feed[`field${fields.temperature}`], v => v >= -40 && v <= 85)
			const failedRead = temperature === 0 && humidity === null
			return { at: Date.parse(feed.created_at), temperature: failedRead ? null : temperature, humidity }
		})
		.filter(r => Number.isFinite(r.at) && (r.temperature !== null || r.humidity !== null))
		.sort((a, b) => a.at - b.at)
}

function mean(values: (number | null)[]) {
	const known = values.filter(v => v !== null)
	return known.length ? known.reduce((sum, v) => sum + v, 0) / known.length : null
}

/** Averages readings into time slots counted from origin. Empty slots are left out rather than filled in. */
export function bucketReadings(readings: Reading[], bucketMs: number, origin = 0): Reading[] {
	const slots = new Map<number, Reading[]>()
	for (const reading of readings) {
		const slot = Math.floor((reading.at - origin) / bucketMs)
		const entries = slots.get(slot)
		if (entries) entries.push(reading)
		else slots.set(slot, [reading])
	}
	return [...slots.values()].map(entries => ({
		at: Math.round(entries.reduce((sum, r) => sum + r.at, 0) / entries.length),
		temperature: mean(entries.map(r => r.temperature)),
		humidity: mean(entries.map(r => r.humidity))
	}))
}

export function findExtremes(readings: Reading[], key: 'temperature' | 'humidity'): Extremes | null {
	const points = readings.flatMap(r => (r[key] === null ? [] : [{ at: r.at, value: r[key] }]))
	if (!points.length) return null
	return {
		high: points.reduce((a, b) => (b.value > a.value ? b : a)),
		low: points.reduce((a, b) => (b.value < a.value ? b : a))
	}
}

export function typicalInterval(readings: Reading[]): number | null {
	const steps = readings.slice(1).map((r, i) => r.at - readings[i]!.at)
	if (!steps.length) return null
	return steps.sort((a, b) => a - b)[Math.floor(steps.length / 2)]!
}
