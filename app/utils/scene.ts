export interface Point {
	at: number
	value: number
}

/** Rounds the data out to whole units and keeps a minimum span, so a steady room draws as a calm ridge. */
export function niceDomain(values: number[], minSpan: number): [number, number] {
	if (!values.length) return [0, minSpan]
	const low = Math.floor(Math.min(...values))
	const high = Math.ceil(Math.max(...values))
	const missing = Math.max(0, minSpan - (high - low))
	return [low - missing / 2, high + missing / 2]
}

/** Tangents for a monotone cubic (Fritsch-Carlson): the curve never rises above or dips below the readings. */
function tangents(points: Point[]) {
	const slopes = points.slice(1).map((p, i) => (p.value - points[i]!.value) / (p.at - points[i]!.at))
	return points.map((_, i) => {
		const before = slopes[i - 1]
		const after = slopes[i]
		if (before === undefined) return after ?? 0
		if (after === undefined) return before
		return before * after <= 0 ? 0 : (2 * before * after) / (before + after)
	})
}

function splitAtGaps(points: Point[], gapMs: number) {
	const runs: Point[][] = []
	for (const point of points) {
		const run = runs.at(-1)
		const last = run?.at(-1)
		if (run && last && point.at - last.at <= gapMs) {
			if (point.at > last.at) run.push(point)
		} else runs.push([point])
	}
	return runs
}

/** Where the first and last moments of the range fall, as shares of the full width. */
export interface PlotSpan {
	from: number
	to: number
}

/**
 * Samples readings at evenly spaced columns across the full width. The land stays level outside
 * the plot span, leaving room for the scale on the left and the sun on the right.
 * Columns where the sensor was silent come back as null.
 */
export function sampleColumns(
	points: Point[],
	start: number,
	end: number,
	columns: number,
	gapMs: number,
	plot: PlotSpan = { from: 0, to: 1 }
) {
	const runs = splitAtGaps(points, gapMs).map(run => ({ run, tangent: tangents(run) }))
	const reach = gapMs / 2
	return Array.from({ length: columns }, (_, column) => {
		const share = (column / (columns - 1) - plot.from) / (plot.to - plot.from)
		const at = start + (end - start) * Math.min(1, Math.max(0, share))
		const match = runs.find(({ run }) => at >= run[0]!.at - reach && at <= run.at(-1)!.at + reach)
		if (!match) return null
		const { run, tangent } = match
		if (at <= run[0]!.at) return run[0]!.value
		if (at >= run.at(-1)!.at) return run.at(-1)!.value
		const i = run.findIndex(p => p.at > at) - 1
		const a = run[i]!
		const b = run[i + 1]!
		const h = b.at - a.at
		const t = (at - a.at) / h
		return (
			(1 + 2 * t) * (1 - t) ** 2 * a.value +
			t * (1 - t) ** 2 * h * tangent[i]! +
			t * t * (3 - 2 * t) * b.value +
			t * t * (t - 1) * h * tangent[i + 1]!
		)
	})
}

const VALUE_STEPS = [0.5, 1, 2, 5, 10, 20, 50]

/** Round values inside the domain, at most maxTicks of them. */
export function valueTicks([low, high]: [number, number], maxTicks: number) {
	const count = (step: number) => Math.floor(high / step) - Math.ceil(low / step) + 1
	const step = VALUE_STEPS.find(s => count(s) <= Math.max(1, maxTicks)) ?? VALUE_STEPS.at(-1)!
	return Array.from({ length: Math.max(0, count(step)) }, (_, i) => (Math.ceil(low / step) + i) * step)
}

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const STEPS = [MINUTE, 5 * MINUTE, 10 * MINUTE, 15 * MINUTE, 30 * MINUTE, HOUR, 2 * HOUR, 3 * HOUR, 6 * HOUR, 12 * HOUR]
const DAY_STEPS = [1, 2, 5, 7, 10, 15]

/** Round clock times (or local midnights on long ranges) that fit in the given number of labels. */
export function timeTicks(start: number, end: number, maxTicks: number) {
	const span = end - start
	const limit = Math.max(1, maxTicks)
	const ticks: number[] = []
	const midnight = new Date(start)
	midnight.setHours(0, 0, 0, 0)

	if (span <= 2 * DAY) {
		const step = STEPS.find(s => span / s <= limit) ?? STEPS.at(-1)!
		for (let at = midnight.getTime(); at <= end; at += step) if (at >= start) ticks.push(at)
		return ticks
	}
	const step = DAY_STEPS.find(s => span / DAY / s <= limit) ?? DAY_STEPS.at(-1)!
	for (const day = midnight; day.getTime() <= end; day.setDate(day.getDate() + step)) {
		if (day.getTime() >= start) ticks.push(day.getTime())
	}
	return ticks
}
