<script lang="ts" setup>
	import type { CurrentResponse, Extreme, HistoryResponse, RangeKey } from '#shared/types/readings'
	import type { SceneBands } from '~/components/room/RoomScene.vue'
	import { RANGES, isRangeKey } from '#shared/utils/ranges'

	const { locale, copy, temperature, humidity, when, ago } = useCopy()

	const storedRange = useCookie<string>('range', { default: () => '1d', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
	const range = computed<RangeKey>({
		get: () => (isRangeKey(storedRange.value) ? storedRange.value : '1d'),
		set: value => (storedRange.value = value)
	})

	const { data: current, reason, load: loadCurrent } = usePolled<CurrentResponse>('/api/current', 15_000)
	const {
		data: history,
		reason: historyReason,
		pending: historyPending,
		load: loadHistory
	} = usePolled<HistoryResponse>(
		() => `/api/history?range=${range.value}`,
		() => RANGES[range.value].pollMs
	)
	const { data: month } = usePolled<HistoryResponse>('/api/history?range=1m', RANGES['1m'].pollMs)

	/* Freshness. Ages use the server clock, because a wall tablet's own clock can drift. */

	const now = useState('now', () => Date.now())
	const clockOffset = ref(0)
	watch(current, answer => answer && (clockOffset.value = answer.serverNow - Date.now()))
	const updateNow = () => (now.value = Date.now() + clockOffset.value)
	onMounted(updateNow)
	watch(clockOffset, updateNow)
	useIntervalFn(updateNow, 5_000)

	const age = computed(() => (current.value?.at ? Math.max(0, now.value - current.value.at) : undefined))
	const isFresh = computed(() => age.value !== undefined && age.value <= current.value!.staleAfterMs)

	const status = computed(() => {
		if (!current.value) return reason.value ? 'unavailable' : 'loading'
		if (!current.value.at) return 'unavailable'
		if (isFresh.value) return 'online'
		return reason.value ? 'disconnected' : 'offline'
	})

	const updated = computed(() => {
		if (age.value === undefined) return undefined
		return isFresh.value ? ago(age.value) : copy.value.lastReading.replace('{time}', ago(age.value))
	})

	/** Something to explain in place of the numbers, or undefined when there are numbers. */
	const problem = computed(() => {
		if (current.value) return current.value.at ? undefined : copy.value.problems.empty
		if (!reason.value) return undefined
		return copy.value.problems[reason.value as keyof typeof copy.value.problems] ?? copy.value.problems.unreachable
	})

	/** "-10.9" needs more room than "30.1"; the number shrinks instead of leaving the screen. */
	const temperatureScale = computed(() => {
		const length = current.value?.temperature == null ? 4 : temperature(current.value.temperature).length
		return Math.min(1, 4.4 / length)
	})

	/* Summaries for the side of each measure */

	const average = computed(() => {
		const values = month.value?.readings.flatMap(r => r.temperature ?? []) ?? []
		return values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : undefined
	})

	/**
	 * While a new range loads the old scene stays up; if it fails, old data must not sit under the new label.
	 * Ranges drawn from raw entries also take in the current reading, which can be newer than the history.
	 */
	const shownHistory = computed(() => {
		const shown = history.value
		if (!shown || (historyReason.value && shown.range !== range.value)) return undefined
		const latest = current.value
		const last = shown.readings.at(-1)
		if (RANGES[shown.range].isAveraged || !isFresh.value || !latest?.at || !last || latest.at <= last.at) return shown
		const { at, temperature, humidity } = latest
		return { ...shown, end: Math.max(shown.end, at), readings: [...shown.readings, { at, temperature, humidity }] }
	})

	function extremes(key: 'temperature' | 'humidity', format: (value: number) => string) {
		const shown = shownHistory.value
		const found = shown?.[key]
		if (!shown || !found) return []
		const kind = shown.range === '1w' || shown.range === '1m' ? shown.range : 'raw'
		const latest = current.value
		const newest =
			latest?.at && latest[key] !== null && kind === 'raw' ? { at: latest.at, value: latest[key] } : undefined
		const high: Extreme = newest && newest.value > found.high.value ? newest : found.high
		const low: Extreme = newest && newest.value < found.low.value ? newest : found.low
		const span = shown.end - shown.start
		return [
			{
				kind: 'high' as const,
				name: copy.value.high[kind],
				value: format(high.value),
				at: when(high.at, span, now.value)
			},
			{
				kind: 'low' as const,
				name: copy.value.low[kind],
				value: format(low.value),
				at: when(low.at, span, now.value)
			}
		]
	}

	const temperatureExtremes = computed(() => extremes('temperature', v => `${temperature(v)}°C`))
	const humidityExtremes = computed(() => extremes('humidity', v => `${humidity(v)}%`))

	const historyNotice = computed(() => {
		if (problem.value || !current.value) return undefined
		if (historyReason.value && !shownHistory.value) return copy.value.historyFailed
		if (!historyPending.value && history.value && !history.value.readings.length) return copy.value.emptyRange
		return undefined
	})

	/* The scene is drawn behind the layout and follows its bands. */

	const room = useTemplateRef('room')
	const ridgeBand = useTemplateRef('ridgeBand')
	const surfaceBand = useTemplateRef('surfaceBand')
	const bands = ref<SceneBands>({ width: 0, height: 0, ridgeTop: 0, ridgeBottom: 0, surfaceTop: 0, surfaceBottom: 0 })

	function measure() {
		if (!room.value || !ridgeBand.value || !surfaceBand.value) return
		const { offsetTop: ridgeTop, offsetHeight: ridgeHeight } = ridgeBand.value
		const { offsetTop: surfaceTop, offsetHeight: surfaceHeight } = surfaceBand.value
		bands.value = {
			width: room.value.offsetWidth,
			height: room.value.offsetHeight,
			ridgeTop,
			ridgeBottom: ridgeTop + ridgeHeight,
			surfaceTop,
			surfaceBottom: surfaceTop + surfaceHeight
		}
	}
	useResizeObserver([room, ridgeBand, surfaceBand], measure)

	const details = useTemplateRef('details')

	useHead({
		htmlAttrs: { lang: locale },
		title: () =>
			isFresh.value && current.value?.temperature != null
				? `${temperature(current.value.temperature)}°C · Room Sense Display`
				: 'Room Sense Display'
	})
</script>

<template>
	<div ref="room" class="room" :class="{ 'without-readings': problem }">
		<RoomScene
			:bands="bands"
			:history="problem ? undefined : shownHistory"
			:is-fresh="isFresh"
			:latest-at="current?.at"
		/>

		<header class="bar">
			<h1 class="truncate text-[1.75rem] font-bold leading-tight">{{ current?.name || 'Room Sense' }}</h1>
			<p class="status" role="status">
				<Icon
					:name="status === 'online' ? 'lucide:wifi' : 'lucide:wifi-off'"
					class="size-5 shrink-0"
					:class="{ invisible: status === 'loading' }"
				/>
				<span class="font-semibold">{{ copy.status[status] }}</span>
			</p>
			<p v-if="updated" class="updated">{{ updated }}</p>
		</header>

		<button
			type="button"
			class="icon-button info"
			:aria-label="copy.details"
			:title="copy.details"
			@click="details?.open()"
		>
			<Icon name="lucide:info" class="size-6" />
		</button>

		<RoomRangePicker v-if="!problem" v-model="range" class="ranges" />

		<section v-if="problem" class="problem">
			<h2 class="text-3xl font-bold sm:text-5xl">{{ problem.title }}</h2>
			<p class="mt-3 max-w-[38rem] text-pretty text-lg sm:text-xl">{{ problem.body }}</p>
			<button type="button" class="solid-button mt-6" @click="(loadCurrent(), loadHistory())">{{ copy.retry }}</button>
		</section>

		<section v-else class="temperature" :aria-busy="status === 'loading'">
			<h2 class="measure">{{ copy.temperature }}</h2>
			<p
				class="reading temperature-reading"
				:class="{ stale: current && !isFresh }"
				:style="{ '--fit': temperatureScale }"
			>
				<template v-if="current?.temperature != null">{{ temperature(current.temperature) }}<span>°C</span></template>
				<template v-else>--<span>°C</span></template>
			</p>
		</section>

		<div class="aside">
			<RoomAnalogClock class="clock" :offset-ms="clockOffset" />

			<dl v-if="!problem" class="facts temperature-facts">
				<div v-if="average !== undefined" class="average">
					<dt>{{ copy.average30 }}</dt>
					<dd>{{ temperature(average) }}°C</dd>
				</div>
				<div v-for="fact in temperatureExtremes" :key="fact.name">
					<dt>
						<RoomExtremeMark :kind="fact.kind" class="mark" />
						<span class="sr-only">{{ fact.name }} {{ fact.at }}</span>
					</dt>
					<dd>{{ fact.value }}</dd>
				</div>
			</dl>
		</div>

		<div ref="ridgeBand" class="ridge-band">
			<p v-if="historyNotice" class="notice" role="status">
				{{ historyNotice }}
				<button v-if="historyReason" type="button" class="underline underline-offset-4" @click="loadHistory()">
					{{ copy.retry }}
				</button>
			</p>
		</div>
		<div ref="surfaceBand" class="surface-band" />

		<section v-if="!problem" class="humidity">
			<h2 class="measure">{{ copy.humidity }}</h2>
			<p class="reading humidity-reading" :class="{ stale: current && !isFresh }">
				<template v-if="current?.humidity != null">{{ humidity(current.humidity) }}<span>%</span></template>
				<template v-else>--<span>%</span></template>
			</p>
		</section>

		<dl v-if="!problem" class="facts humidity-facts">
			<div v-for="fact in humidityExtremes" :key="fact.name">
				<dt>
					<RoomExtremeMark :kind="fact.kind" class="mark" />
					<span class="sr-only">{{ fact.name }} {{ fact.at }}</span>
				</dt>
				<dd>{{ fact.value }}</dd>
			</div>
		</dl>

		<RoomSensorDetails ref="details" :current="current" />
	</div>
</template>

<style scoped>
	.room {
		--gutter: max(clamp(1.25rem, 3.4vw, 3rem), env(safe-area-inset-left), env(safe-area-inset-right));
		--safe-bottom: env(safe-area-inset-bottom, 0px);
		--axis-bottom: calc(1.125rem + var(--safe-bottom));
		position: relative;
		isolation: isolate;
		display: grid;
		grid-template:
			'bar ranges info' auto
			'temperature temperature-facts temperature-facts' auto
			'ridge ridge ridge' minmax(7rem, 1fr)
			'surface surface surface' clamp(3.5rem, 11svh, 8rem)
			'humidity humidity-facts humidity-facts' auto
			/ minmax(0, 1fr) auto auto;
		min-height: 100svh;
		padding: calc(1.25rem + env(safe-area-inset-top, 0px)) var(--gutter) calc(var(--axis-bottom) + 2.25rem);
		font-variant-numeric: tabular-nums;
		color: hsl(var(--ink));
		background: hsl(var(--sky));
	}

	/* The scene sits behind the text, but its scrub area must still receive the pointer. */
	.temperature,
	.humidity,
	.facts,
	.bar {
		position: relative;
		pointer-events: none;
	}

	.ranges,
	.info,
	.problem {
		position: relative;
	}

	.ridge-band,
	.surface-band {
		margin-inline: calc(-1 * var(--gutter));
		pointer-events: none;
	}

	.bar {
		grid-area: bar;
		display: flex;
		min-width: 0;
		align-items: center;
		gap: 0.25rem 1.25rem;
		font-size: clamp(1.25rem, 2.2svh, 1.75rem);
	}

	.status {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		white-space: nowrap;
	}

	.updated {
		white-space: nowrap;
	}

	.ranges {
		grid-area: ranges;
		margin-right: 0.5rem;
	}

	.info {
		grid-area: info;
		margin-right: -0.625rem;
	}

	.temperature {
		grid-area: temperature;
		margin-top: 1rem;
	}

	.problem {
		grid-area: 2 / 1 / 3 / -1;
		padding-block: 2rem 3rem;
	}

	.measure {
		font-size: 1.625rem;
		font-weight: 600;
		line-height: 1.2;
	}

	.reading {
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 0.95;
		white-space: nowrap;
	}

	.reading span {
		letter-spacing: 0;
	}

	.reading.stale {
		opacity: 0.6;
	}

	.temperature-reading {
		margin-left: -0.035em;
		font-size: min(20.5vw, 32svh);
	}

	.temperature-reading span {
		position: relative;
		top: 0.16em;
		margin-left: 0.06em;
		vertical-align: top;
		font-size: 0.34em;
		line-height: 1;
	}

	.facts {
		display: grid;
		gap: 0.25rem 1.5rem;
		font-size: clamp(1.125rem, 2svh, 1.625rem);
	}

	.facts > div {
		display: flex;
		align-items: center;
		justify-content: end;
		gap: 0.625rem;
	}

	.facts .mark {
		width: 2em;
		height: 1.25em;
	}

	.facts dt {
		white-space: nowrap;
	}

	.facts dd {
		font-size: 1.15em;
		font-weight: 700;
	}

	.facts > .average {
		flex-direction: column;
		align-items: end;
		gap: 0;
		margin-bottom: 0.5rem;
	}

	.facts .average dd {
		font-size: clamp(2.5rem, 4.6svh, 3.75rem);
		line-height: 1.1;
	}

	/* Clock and facts share the sky to the right of the number. */
	.aside {
		position: relative;
		grid-column: 1 / -1;
		grid-row: 2;
		display: flex;
		align-items: center;
		justify-self: end;
		gap: clamp(1.5rem, 5vw, 5rem);
		margin-top: 1.125rem;
		pointer-events: none;
	}

	.clock {
		flex-shrink: 0;
		width: min(24svh, 16vw);
	}

	.temperature-facts {
		--mark-dot: hsl(var(--marker));
		--mark-ground: hsl(var(--sky));
		align-self: start;
	}

	.ridge-band {
		grid-area: ridge;
		display: grid;
		place-items: center;
	}

	.notice {
		position: relative;
		pointer-events: auto;
		padding-inline: var(--gutter);
		text-align: center;
		font-size: 1.25rem;
		font-weight: 600;
	}

	.surface-band {
		grid-area: surface;
	}

	.humidity {
		grid-area: humidity;
		display: flex;
		align-items: baseline;
		gap: 1.5rem;
		color: hsl(var(--on-water));
	}

	.humidity-reading {
		font-size: min(11vw, 14svh);
	}

	.humidity-reading span {
		margin-left: 0.04em;
		font-size: 0.5em;
	}

	.humidity-facts {
		--mark-dot: hsl(var(--sun));
		--mark-ground: hsl(var(--water));
		grid-area: humidity-facts;
		align-self: center;
		justify-self: end;
		color: hsl(var(--on-water));
	}

	/* The print at rest: flat land, calm water, and the explanation in the sky. */
	.room.without-readings {
		padding-bottom: 16svh;
	}

	/* Portrait tablets: the number has room to grow sideways, the facts move under it. */
	@media (max-width: 1023px) and (orientation: portrait) {
		.room {
			--axis-bottom: calc(5.25rem + var(--safe-bottom));
			grid-template:
				'bar info' auto
				'temperature temperature' auto
				'temperature-facts temperature-facts' auto
				'ridge ridge' minmax(9rem, 1fr)
				'surface surface' clamp(3.5rem, 9svh, 7rem)
				'humidity-name humidity-reading' auto
				'humidity-facts humidity-reading' auto
				/ minmax(0, 1fr) auto;
			padding-top: calc(1rem + env(safe-area-inset-top, 0px));
		}

		.bar {
			grid-column: 1 / -1;
			flex-wrap: wrap;
			align-self: center;
			padding-right: 3.5rem;
			font-size: 1.0625rem;
		}

		.bar h1 {
			flex-basis: 100%;
		}

		.info {
			grid-area: 1 / 2;
			align-self: start;
			justify-self: end;
		}

		.temperature {
			margin-top: 1.5rem;
		}

		.temperature-reading {
			font-size: min(39vw * var(--fit), 27svh);
		}

		.facts {
			font-size: 1rem;
		}

		.facts > div {
			justify-content: start;
		}

		/* The average, then its extremes stacked beside it. */
		.temperature-facts {
			grid-template-columns: auto auto;
			align-self: end;
			gap: 0 1.25rem;
		}

		.temperature-facts > .average {
			grid-row: 1 / span 2;
		}

		.humidity-facts {
			align-self: start;
			gap: 0.125rem;
		}

		.aside {
			grid-area: temperature-facts;
			flex-direction: row-reverse;
			align-items: end;
			justify-content: space-between;
			justify-self: stretch;
			gap: 0.75rem;
			margin-top: 0.75rem;
		}

		.clock {
			width: clamp(3.75rem, 17vw, 9rem);
		}

		.facts dd {
			font-size: 1.25rem;
		}

		.facts > .average {
			align-items: start;
			justify-content: end;
			margin: 0;
		}

		.facts .average dd {
			font-size: 1.75rem;
			line-height: 1.5rem;
			padding-bottom: 0.125rem;
		}

		.humidity-facts {
			justify-self: start;
		}

		/* Name and facts stack on the left of the number. */
		.humidity {
			display: contents;
		}

		.humidity > * {
			position: relative;
			pointer-events: none;
		}

		.humidity .measure {
			grid-area: humidity-name;
		}

		.humidity-reading {
			grid-area: humidity-reading;
			align-self: center;
			font-size: min(24vw, 13svh);
		}

		.humidity-facts {
			margin-top: 0.375rem;
		}

		/* Within thumb reach, on the water. */
		.ranges {
			--pill-ink: hsl(var(--on-water));
			--pill-ground: hsl(var(--water));
			position: absolute;
			inset: auto var(--gutter) calc(1.25rem + var(--safe-bottom));
			margin: 0;
		}

		.ranges :deep(button) {
			flex: 1 1 0;
			min-width: 44px;
			padding-inline: 0;
			font-size: clamp(0.875rem, 3.9vw, 1.125rem);
		}
	}

	/* Upright tablets are also read from across the room. */
	@media (min-width: 600px) and (max-width: 1023px) and (orientation: portrait) {
		.temperature-facts {
			column-gap: 2.5rem;
		}

		.facts {
			font-size: 1.1875rem;
		}

		.facts .average dd {
			font-size: clamp(2.75rem, 6vw, 3.75rem);
			line-height: 1;
		}
	}

	@media (max-width: 379px) and (orientation: portrait) {
		.temperature-facts {
			column-gap: 0.75rem;
			font-size: 0.875rem;
		}
	}

	/* Small phones */
	@media (max-height: 740px) and (max-width: 520px) and (orientation: portrait) {
		.room {
			--axis-bottom: calc(4rem + var(--safe-bottom));
			grid-template-rows: auto auto auto minmax(5.5rem, 1fr) 2.75rem auto auto;
			padding-top: calc(0.5rem + env(safe-area-inset-top, 0px));
			padding-bottom: calc(var(--axis-bottom) + 1.75rem);
		}

		.ranges {
			bottom: calc(0.75rem + var(--safe-bottom));
		}

		.temperature {
			margin-top: 0.5rem;
		}

		.aside {
			margin-top: 0.25rem;
		}

		.temperature-reading {
			font-size: min(34vw * var(--fit), 22svh);
		}
	}

	/* Phones on their side */
	@media (max-height: 520px) and (orientation: landscape) {
		.room {
			--axis-bottom: calc(0.5rem + var(--safe-bottom));
			padding-top: calc(0.5rem + env(safe-area-inset-top, 0px));
			grid-template-rows: auto auto minmax(4rem, 1fr) 1.75rem auto;
		}

		.bar {
			font-size: 1rem;
			gap: 0.75rem;
		}

		.ranges :deep(button) {
			padding-inline: 0.625rem;
			font-size: 1rem;
		}

		.temperature,
		.aside {
			margin-top: 0.25rem;
		}

		.measure {
			font-size: 1.125rem;
		}

		.temperature-reading {
			font-size: 25svh;
		}

		.facts {
			font-size: 1rem;
			gap: 0 1rem;
		}

		.facts dd {
			font-size: 1.125rem;
		}

		.facts > .average {
			flex-direction: row;
			align-items: baseline;
			gap: 0.75rem;
			margin: 0;
		}

		.facts .average dd {
			font-size: 1.5rem;
		}
	}
</style>
