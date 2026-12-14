<script lang="ts" setup>
	const props = defineProps<{
		/** Added to this device's clock, whose own time may have drifted. */
		offsetMs: number
	}>()

	const { copy, clock } = useCopy()

	const size = 100
	const center = size / 2
	const marks = Array.from({ length: 12 }, (_, hour) => ({ hour, isQuarter: hour % 3 === 0 }))

	// The server does not know the viewer's time zone, so the hands appear once mounted.
	const time = ref<Date>()
	const { pause, resume } = useIntervalFn(update, 1000, { immediate: false })

	function update() {
		time.value = new Date(Date.now() + props.offsetMs)
	}

	onMounted(() => {
		update()
		resume()
	})
	watch(() => props.offsetMs, update, { flush: 'post' })

	const visibility = useDocumentVisibility()
	watch(visibility, state => {
		if (state !== 'visible') return pause()
		update()
		resume()
	})

	const hands = computed(() => {
		if (!time.value) return undefined
		const seconds = time.value.getSeconds()
		const minutes = time.value.getMinutes() + seconds / 60
		return { hour: (time.value.getHours() % 12) * 30 + minutes / 2, minute: minutes * 6, second: seconds * 6 }
	})

	const label = computed(() => (time.value ? `${copy.value.clock}: ${clock(time.value.getTime())}` : copy.value.clock))
</script>

<template>
	<svg :viewBox="`0 0 ${size} ${size}`" role="img" :aria-label="label">
		<circle :cx="center" :cy="center" r="49" class="fill-card" />
		<line
			v-for="mark in marks"
			:key="mark.hour"
			:x1="center"
			:x2="center"
			y1="6"
			:y2="mark.isQuarter ? 15 : 10"
			class="stroke-ink"
			:stroke-width="mark.isQuarter ? 4 : 2"
			:transform="`rotate(${mark.hour * 30} ${center} ${center})`"
		/>
		<g v-if="hands" stroke-linecap="round">
			<line
				:x1="center"
				:x2="center"
				y1="55"
				y2="27"
				class="stroke-ink"
				stroke-width="6"
				:transform="`rotate(${hands.hour} ${center} ${center})`"
			/>
			<line
				:x1="center"
				:x2="center"
				y1="56"
				y2="19"
				class="stroke-ink"
				stroke-width="3.5"
				:transform="`rotate(${hands.minute} ${center} ${center})`"
			/>
			<line
				:x1="center"
				:x2="center"
				y1="60"
				y2="12"
				class="stroke-marker"
				stroke-width="1.5"
				:transform="`rotate(${hands.second} ${center} ${center})`"
			/>
			<circle :cx="center" :cy="center" r="3.5" class="fill-marker" />
		</g>
	</svg>
</template>
