<script lang="ts" setup>
	import type { RangeKey } from '#shared/types/readings'
	import { RANGE_KEYS } from '#shared/utils/ranges'

	const range = defineModel<RangeKey>({ required: true })
	const { copy } = useCopy()
</script>

<template>
	<div class="range-picker flex" role="group" :aria-label="copy.range">
		<button
			v-for="key in RANGE_KEYS"
			:key="key"
			type="button"
			class="pill"
			:aria-pressed="range === key"
			:aria-label="copy.rangeNames[key]"
			:title="copy.rangeNames[key]"
			@click="range = key"
		>
			{{ copy.ranges[key] }}
		</button>
	</div>
</template>

<style scoped>
	.pill {
		min-width: 3.25rem;
		min-height: 44px;
		padding-inline: 0.875rem;
		border-radius: 999px;
		font-size: 1.125rem;
		font-weight: 600;
		white-space: nowrap;
		color: var(--pill-ink, hsl(var(--ink)));
		transition:
			background-color 180ms ease-out,
			color 180ms ease-out;
	}

	@media (hover: hover) {
		.pill:hover {
			background: color-mix(in srgb, var(--pill-ink, hsl(var(--ink))) 14%, transparent);
		}
	}

	.pill:active {
		background: color-mix(in srgb, var(--pill-ink, hsl(var(--ink))) 24%, transparent);
	}

	.pill[aria-pressed='true'] {
		background: var(--pill-ink, hsl(var(--ink)));
		color: var(--pill-ground, hsl(var(--sky)));
	}

	.pill:focus-visible {
		outline: 3px solid var(--pill-ink, hsl(var(--ink)));
		outline-offset: 2px;
	}
</style>
