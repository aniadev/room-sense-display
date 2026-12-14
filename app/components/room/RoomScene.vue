<script lang="ts" setup>
	import type { HistoryResponse, Reading } from '#shared/types/readings'

	/** Vertical bands of the print, measured from the page layout, in pixels. */
	export interface SceneBands {
		width: number
		height: number
		ridgeTop: number
		ridgeBottom: number
		surfaceTop: number
		surfaceBottom: number
	}

	const props = defineProps<{
		bands: SceneBands
		history?: HistoryResponse
		/** The latest reading is recent. When it is not, the sun sets. */
		isFresh: boolean
		/** Time of the latest reading, where the sun stands. */
		latestAt?: number | null
	}>()

	const COLUMNS = 320
	/** Value for columns without readings: the layer sinks to its base. */
	const SILENT = -1
	const TEMPERATURE_SPAN = 3
	const HUMIDITY_SPAN = 10

	const { copy, temperature, humidity, axisNumber, when, tick } = useCopy()
	const reducedMotion = usePreferredReducedMotion()

	const readings = computed(() => props.history?.readings ?? [])

	const sunRadius = computed(() => {
		const { width, ridgeTop, ridgeBottom } = props.bands
		const byWidth = Math.min(46, Math.max(22, width * 0.04))
		return Math.max(14, Math.min(byWidth, (ridgeBottom - ridgeTop) * 0.22))
	})
	/** "Now" stands one sun's width in from the edge, so the sun is whole and exactly on it. */
	const nowX = computed(() => Math.max(1, props.bands.width - sunRadius.value * 1.4))

	/** The scale's numbers get their own column, so no reading is drawn underneath them. */
	const plotX = computed(() => {
		const fontSize = Math.min(20, Math.max(14, props.bands.height * 0.017))
		return Math.min(props.bands.width / 4, 20 + fontSize * 0.62 * 4)
	})

	function layer(key: 'temperature' | 'humidity', minSpan: number) {
		const atRest = new Array<number>(COLUMNS).fill(0)
		const silent = new Array<number>(COLUMNS).fill(SILENT)
		const points = computed(() => readings.value.flatMap(r => (r[key] === null ? [] : [{ at: r.at, value: r[key] }])))
		const domain = computed(() =>
			niceDomain(
				points.value.map(p => p.value),
				minSpan
			)
		)
		const target = computed(() => {
			const history = props.history
			if (!history) return atRest
			if (!points.value.length) return silent
			const [low, high] = domain.value
			const width = props.bands.width || 1
			const plot = { from: plotX.value / width, to: nowX.value / width }
			return sampleColumns(points.value, history.start, history.end, COLUMNS, history.gapMs, plot).map(v =>
				v === null ? SILENT : (v - low) / (high - low)
			)
		})
		const levels = useTransition(target, {
			duration: 600,
			transition: [0.16, 1, 0.3, 1],
			disabled: computed(() => reducedMotion.value === 'reduce')
		})
		return { points, domain, levels, isSilent: computed(() => target.value.map(level => level === SILENT)) }
	}

	const ridge = layer('temperature', TEMPERATURE_SPAN)
	const water = layer('humidity', HUMIDITY_SPAN)

	function ridgeY(level: number) {
		const { ridgeTop, ridgeBottom, surfaceBottom } = props.bands
		const top = ridgeTop + sunRadius.value * 0.9
		const foot = Math.max(top, ridgeBottom - (ridgeBottom - top) * 0.12)
		return level >= 0 ? foot - level * (foot - top) : foot - level * (surfaceBottom - foot)
	}

	function waterY(level: number) {
		const { surfaceTop, surfaceBottom } = props.bands
		return surfaceBottom - Math.max(0, level) * (surfaceBottom - surfaceTop)
	}

	const ridgeLine = computed(() => ridge.levels.value.map(ridgeY))
	const waterLine = computed(() => water.levels.value.map(waterY))
	/**
	 * Shading at the foot of the land, not a second series: a broad, smoothed shape
	 * that keeps none of the ridge's detail and carries no gridlines.
	 */
	const foothillLine = computed(() => {
		const base = props.bands.surfaceBottom
		const reach = Math.round(COLUMNS * 0.09)
		return ridgeLine.value.map((y, i) => {
			let sum = 0
			let count = 0
			for (let j = Math.max(0, i - reach); j <= Math.min(COLUMNS - 1, i + reach); j++) {
				if (ridge.isSilent.value[j] !== ridge.isSilent.value[i]) continue
				sum += ridgeLine.value[j]!
				count++
			}
			const broad = sum / count
			return Math.min(base, Math.max(y + 10, broad + (base - broad) * 0.5))
		})
	})

	/** Where readings stop or start again the edge is cut straight, like a missing strip of the print. */
	function silhouette(line: number[], isSilent: boolean[]) {
		const step = props.bands.width / (COLUMNS - 1)
		let path = `M0 ${line[0]!.toFixed(1)}`
		for (let i = 1; i < line.length; i++) {
			const x = (i * step).toFixed(1)
			path += isSilent[i] === isSilent[i - 1] ? `L${x} ${line[i]!.toFixed(1)}` : `H${x}V${line[i]!.toFixed(1)}`
		}
		return `${path}V${props.bands.height}H0Z`
	}

	/** Silent stretches wide enough to carry a label. */
	const silences = computed(() => {
		if (!readings.value.length) return []
		const step = props.bands.width / (COLUMNS - 1)
		const found: { x: number; width: number }[] = []
		let from: number | undefined
		for (let i = 0; i <= COLUMNS; i++) {
			const silent = i < COLUMNS && ridge.isSilent.value[i]! && water.isSilent.value[i]!
			if (silent) from ??= i
			else if (from !== undefined) {
				found.push({ x: ((from + i - 1) / 2) * step, width: (i - 1 - from) * step })
				from = undefined
			}
		}
		return found.filter(s => s.width > 96)
	})

	const ridgePath = computed(() => silhouette(ridgeLine.value, ridge.isSilent.value))
	const foothillPath = computed(() => silhouette(foothillLine.value, ridge.isSilent.value))
	const waterPath = computed(() => silhouette(waterLine.value, water.isSilent.value))

	function lineAt(line: number[], x: number) {
		const position = (Math.min(props.bands.width, Math.max(0, x)) / props.bands.width) * (COLUMNS - 1)
		const i = Math.min(COLUMNS - 2, Math.floor(position))
		return line[i]! + (line[i + 1]! - line[i]!) * (position - i)
	}

	function xOf(at: number) {
		const { start, end } = props.history!
		return plotX.value + ((at - start) / (end - start)) * (nowX.value - plotX.value)
	}

	/* Grid: each measure has its own band, so each gets its own lines and numbers. */

	const lineSpacing = computed(() => (props.bands.height < 520 ? 20 : 26))

	function gridLines(source: typeof ridge, toY: (level: number) => number, format: (value: number) => string) {
		if (!source.points.value.length) return []
		const [low, high] = source.domain.value
		const room = Math.abs(toY(0) - toY(1))
		return valueTicks([low, high], Math.floor(room / lineSpacing.value) + 1).map(value => ({
			value,
			y: toY((value - low) / (high - low)),
			text: format(value)
		}))
	}

	/** Distance at which two numbers in the scale would touch. */
	const NUMBER_HEIGHT = 24

	/** The lowest line is dropped when its number would touch the humidity heading below. */
	const humidityGrid = computed(() =>
		gridLines(water, waterY, v => `${axisNumber(v)}%`).filter(line => line.y < props.bands.surfaceBottom - 14)
	)
	const temperatureGrid = computed(() => {
		const limit = Math.min(...humidityGrid.value.map(line => line.y)) - NUMBER_HEIGHT
		return gridLines(ridge, ridgeY, v => `${axisNumber(v)}°`).filter(line => line.y < limit)
	})

	/* Scrubbing: the sun leaves "now" and travels the ridge to an earlier reading. */

	const selectedAt = ref<number>()
	const selected = computed(() => readings.value.find(r => r.at === selectedAt.value))
	const { start: releaseLater, stop: keep } = useTimeoutFn(release, 4000, { immediate: false })

	function release() {
		selectedAt.value = undefined
	}

	watch(() => props.history?.range, release)

	function selectNearest(event: PointerEvent) {
		if (!props.history || !readings.value.length) return
		keep()
		const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
		const { start, end } = props.history
		const at = start + ((event.clientX - box.left - plotX.value) / (nowX.value - plotX.value)) * (end - start)
		selectedAt.value = readings.value.reduce((a, b) => (Math.abs(b.at - at) < Math.abs(a.at - at) ? b : a)).at
	}

	function onPointerDown(event: PointerEvent) {
		;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
		selectNearest(event)
	}

	function onPointerMove(event: PointerEvent) {
		if (event.pointerType === 'mouse' || event.pressure > 0) selectNearest(event)
	}

	function onPointerEnd(event: PointerEvent) {
		// A finger covers the label, so it stays readable for a moment after lifting.
		if (event.pointerType !== 'mouse') releaseLater()
	}

	const selectedIndex = computed(() =>
		selected.value ? readings.value.indexOf(selected.value) : readings.value.length - 1
	)

	function onKeydown(event: KeyboardEvent) {
		const last = readings.value.length - 1
		const moves: Record<string, number> = {
			ArrowLeft: selectedIndex.value - 1,
			ArrowDown: selectedIndex.value - 1,
			ArrowRight: selectedIndex.value + 1,
			ArrowUp: selectedIndex.value + 1,
			PageDown: selectedIndex.value - 6,
			PageUp: selectedIndex.value + 6,
			Home: 0,
			End: last
		}
		if (event.key === 'Escape') return release()
		const next = moves[event.key]
		if (next === undefined || last < 0) return
		event.preventDefault()
		selectedAt.value = readings.value[Math.min(last, Math.max(0, next))]!.at
	}

	function describe(reading: Reading) {
		const parts = [
			reading.temperature === null ? '' : `${temperature(reading.temperature)}°C`,
			reading.humidity === null ? '' : `${humidity(reading.humidity)}%`
		]
		return { time: when(reading.at, props.history!.end - props.history!.start), values: parts.filter(Boolean) }
	}

	const marker = computed(() => {
		if (!selected.value) return undefined
		const x = xOf(selected.value.at)
		const { time } = describe(selected.value)
		const { temperature: degrees, humidity: percent } = selected.value
		/** One entry per measure the reading has; the icon and its colour name the measure. */
		const values = [
			degrees === null ? null : { icon: 'lucide:thermometer', badge: 'bg-ridge', text: temperature(degrees), unit: '°C' },
			percent === null ? null : { icon: 'lucide:droplet', badge: 'bg-water', text: humidity(percent), unit: '%' }
		].filter(value => value !== null)
		return { x, ridge: lineAt(ridgeLine.value, x), water: lineAt(waterLine.value, x), time, values }
	})

	const sun = computed(() => {
		const at = selected.value?.at ?? (props.isFresh ? props.latestAt : undefined) ?? readings.value.at(-1)?.at
		if (at === undefined || !props.history) return undefined
		const x = Math.min(nowX.value, Math.max(0, xOf(at)))
		const isUp = props.isFresh || !!selected.value
		const land = lineAt(ridgeLine.value, x)
		return { x, y: isUp ? land - sunRadius.value * 0.26 : props.bands.surfaceBottom + sunRadius.value }
	})

	const labelSize = ref({ width: 0, height: 0 })
	const label = useTemplateRef('label')
	useResizeObserver(label, ([entry]) => {
		const { inlineSize, blockSize } = entry!.borderBoxSize[0]!
		labelSize.value = { width: inlineSize, height: blockSize }
	})

	const labelStyle = computed(() => {
		if (!marker.value) return undefined
		const half = labelSize.value.width / 2 + 12
		const x = Math.min(props.bands.width - half, Math.max(half, marker.value.x))
		// A low ridge must not push the card down onto the current humidity.
		const y = Math.min(marker.value.ridge + 18, props.bands.surfaceBottom - labelSize.value.height - 8)
		return { transform: `translate(${x}px, ${y}px) translateX(-50%)` }
	})

	const valueText = computed(() => {
		const reading = readings.value[selectedIndex.value]
		if (!reading) return copy.value.emptyRange
		const { time, values } = describe(reading)
		return `${time}: ${values.join(', ')}`
	})

	/* Time axis */

	const nowLabel = useTemplateRef('nowLabel')
	const nowLabelWidth = ref(60)
	useResizeObserver(nowLabel, ([entry]) => (nowLabelWidth.value = entry!.borderBoxSize[0]!.inlineSize))
	const nowLabelX = computed(() => Math.min(nowX.value, props.bands.width - nowLabelWidth.value / 2 - 8))

	const ticks = computed(() => {
		if (!props.history) return []
		const { start, end } = props.history
		const { width } = props.bands
		return timeTicks(start, end, Math.floor(width / 78))
			.map(at => ({ at, x: xOf(at), text: tick(at, end - start) }))
			.filter(t => {
				const half = t.text.length * 5
				return t.x - half > 8 && t.x + half < nowLabelX.value - nowLabelWidth.value / 2 - 16
			})
	})
</script>

<template>
	<div class="absolute inset-0 overflow-hidden">
		<svg
			v-if="bands.width"
			class="absolute inset-0"
			:width="bands.width"
			:height="bands.height"
			:viewBox="`0 0 ${bands.width} ${bands.height}`"
			aria-hidden="true"
		>
			<circle v-if="sun" class="sun fill-sun" :r="sunRadius" :style="{ transform: `translate(${sun.x}px, ${sun.y}px)` }" />
			<path :d="ridgePath" class="fill-ridge" />
			<g class="stroke-ink" stroke-opacity="0.1">
				<line v-for="line in temperatureGrid" :key="line.value" x1="0" :x2="bands.width" :y1="line.y" :y2="line.y" />
				<line v-for="t in ticks" :key="t.at" :x1="t.x" :x2="t.x" :y1="bands.ridgeTop" :y2="bands.surfaceBottom" />
			</g>
			<path :d="foothillPath" class="fill-foothill" />
			<path :d="waterPath" class="fill-water" />
			<g class="stroke-water-foreground" stroke-opacity="0.13">
				<line v-for="line in humidityGrid" :key="line.value" x1="0" :x2="bands.width" :y1="line.y" :y2="line.y" />
			</g>
			<g v-if="marker">
				<line :x1="marker.x" :x2="marker.x" :y1="marker.ridge" :y2="marker.water" class="stroke-ink" stroke-width="2" />
				<circle :cx="marker.x" :cy="marker.ridge" r="6" class="fill-sky stroke-ink" stroke-width="3" />
				<circle :cx="marker.x" :cy="marker.water" r="6" class="fill-sky stroke-ink" stroke-width="3" />
			</g>
		</svg>

		<div class="scale" aria-hidden="true">
			<span v-for="line in temperatureGrid" :key="line.value" class="bg-sky text-ink" :style="{ top: `${line.y}px` }">
				{{ line.text }}
			</span>
			<span
				v-for="line in humidityGrid"
				:key="line.value"
				class="bg-water text-water-foreground"
				:style="{ top: `${line.y}px` }"
			>
				{{ line.text }}
			</span>
		</div>

		<div
			v-if="readings.length"
			class="scrub"
			role="slider"
			tabindex="0"
			aria-orientation="horizontal"
			:aria-label="copy.scrub"
			:aria-valuemin="0"
			:aria-valuemax="readings.length - 1"
			:aria-valuenow="selectedIndex"
			:aria-valuetext="valueText"
			:style="{ top: `${bands.ridgeTop}px`, height: `${bands.surfaceBottom - bands.ridgeTop}px` }"
			@pointerdown="onPointerDown"
			@pointermove="onPointerMove"
			@pointerup="onPointerEnd"
			@pointercancel="onPointerEnd"
			@pointerleave="$event.pointerType === 'mouse' && release()"
			@keydown="onKeydown"
			@blur="release"
		/>

		<div v-if="marker" ref="label" class="scrub-label bg-card text-ink" :style="labelStyle" aria-hidden="true">
			<p class="scrub-time">
				<Icon name="lucide:clock" class="size-[1.1em]" />
				{{ marker.time }}
			</p>
			<div class="flex gap-5">
				<p v-for="value in marker.values" :key="value.unit" class="scrub-value">
					<span class="scrub-badge text-water-foreground" :class="value.badge">
						<Icon :name="value.icon" class="size-[1.25rem]" />
					</span>
					<span>{{ value.text }}<small>{{ value.unit }}</small></span>
				</p>
			</div>
		</div>

		<p
			v-for="silence in silences"
			:key="silence.x"
			class="absolute -translate-x-1/2 -translate-y-full text-center text-base font-semibold leading-tight text-ink"
			:style="{ left: `${silence.x}px`, top: `${bands.surfaceBottom - 14}px`, maxWidth: `${silence.width - 12}px` }"
		>
			{{ copy.noReadings }}
		</p>

		<div v-if="history" class="axis text-water-foreground" aria-hidden="true">
			<span v-for="t in ticks" :key="t.at" class="absolute -translate-x-1/2" :style="{ left: `${t.x}px` }">{{
				t.text
			}}</span>
			<span ref="nowLabel" class="absolute -translate-x-1/2 font-semibold" :style="{ left: `${nowLabelX}px` }">{{
				copy.now
			}}</span>
		</div>
	</div>
</template>

<style scoped>
	.sun {
		transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	.scrub {
		position: absolute;
		left: 0;
		right: 0;
		cursor: ew-resize;
		touch-action: pan-y;
	}

	.scrub:focus-visible {
		outline: 3px solid hsl(var(--ink));
		outline-offset: -6px;
		border-radius: 12px;
	}

	.scrub-label {
		position: absolute;
		top: 0;
		left: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.375rem;
		padding: 0.625rem 1rem 0.75rem;
		border-radius: 1.25rem;
		white-space: nowrap;
		pointer-events: none;
	}

	.scrub-time {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		font-size: 1.125rem;
		line-height: 1.25;
	}

	.scrub-value {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: clamp(1.75rem, 3.6svh, 2.5rem);
		font-weight: 700;
		line-height: 1;
	}

	.scrub-value small {
		margin-left: 0.04em;
		font-size: 0.55em;
	}

	.scrub-badge {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 999px;
	}

	/* Numbers sit in the left margin, each on its own ink so they read over any layer. */
	.scale span {
		position: absolute;
		left: 0.25rem;
		transform: translateY(-50%);
		padding: 0.0625rem 0.3125rem;
		border-radius: 0.375rem;
		font-size: clamp(0.875rem, 1.7svh, 1.25rem);
		font-weight: 600;
		line-height: 1.25;
	}

	.axis {
		position: absolute;
		left: 0;
		right: 0;
		bottom: var(--axis-bottom);
		height: 1.5rem;
		white-space: nowrap;
		font-size: clamp(1.0625rem, 1.9svh, 1.5rem);
		line-height: 1.5rem;
	}

	@media (prefers-reduced-motion: reduce) {
		.sun {
			transition: none;
		}
	}
</style>
