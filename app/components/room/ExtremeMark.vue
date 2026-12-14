<script lang="ts" setup>
	defineProps<{ kind: 'high' | 'low' }>()
</script>

<!-- A stretch of the chart's own line with its reading marked: on the crest for high, in the dip for low. -->
<template>
	<svg viewBox="0 0 32 20" fill="none" aria-hidden="true" :class="{ 'is-low': kind === 'low' }">
		<path d="M2 17C9.5 17 10 5 16 5S22.5 17 30 17" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" />
		<circle cx="16" cy="5" r="3.75" class="dot" />
	</svg>
</template>

<style scoped>
	.is-low {
		transform: scaleY(-1);
	}

	/* The ring in the ground colour lifts the dot off the line. */
	.dot {
		fill: var(--mark-dot);
		stroke: var(--mark-ground);
		stroke-width: 1.5;
	}
</style>
