<script lang="ts" setup>
	import type { CurrentResponse } from '#shared/types/readings'
	import type { Locale } from '~/composables/useCopy'

	defineProps<{ current?: CurrentResponse }>()

	const { locale, copy, moment, duration } = useCopy()
	const colorMode = useColorMode()
	const dialog = useTemplateRef('dialog')

	const appearances = ['system', 'light', 'dark'] as const
	const languages: { value: Locale; name: string }[] = [
		{ value: 'en', name: 'English' },
		{ value: 'vi', name: 'Tiếng Việt' }
	]

	defineExpose({ open: () => dialog.value?.showModal() })
</script>

<template>
	<!-- A click on the dialog element itself is a click on its backdrop. -->
	<dialog ref="dialog" class="details" aria-labelledby="details-title" @click.self="dialog?.close()">
		<div class="flex min-h-full flex-col gap-8 p-6 sm:p-8">
			<div class="flex items-center justify-between gap-4">
				<h2 id="details-title" class="text-2xl font-bold">{{ copy.details }}</h2>
				<button type="button" class="icon-button -mr-2" :aria-label="copy.close" @click="dialog?.close()">
					<Icon name="lucide:x" class="size-6" />
				</button>
			</div>

			<dl v-if="current" class="grid gap-4 text-lg">
				<div>
					<dt class="text-base text-muted-foreground">{{ copy.channel }}</dt>
					<dd class="font-semibold">
						{{ current.name ? `${current.name} (${current.channelId})` : current.channelId }}
					</dd>
				</div>
				<div v-if="current.at">
					<dt class="text-base text-muted-foreground">{{ copy.updated }}</dt>
					<dd class="font-semibold">{{ moment(current.at) }}</dd>
				</div>
				<div v-if="current.intervalMs">
					<dt class="text-base text-muted-foreground">{{ copy.interval }}</dt>
					<dd class="font-semibold">{{ duration(current.intervalMs) }}</dd>
				</div>
			</dl>

			<fieldset>
				<legend class="mb-2 text-base text-muted-foreground">{{ copy.appearance }}</legend>
				<div class="choices">
					<label v-for="mode in appearances" :key="mode" class="choice">
						<input v-model="colorMode.preference" type="radio" name="appearance" :value="mode" class="sr-only" />
						{{ copy.appearances[mode] }}
					</label>
				</div>
			</fieldset>

			<fieldset>
				<legend class="mb-2 text-base text-muted-foreground">{{ copy.language }}</legend>
				<div class="choices">
					<label v-for="language in languages" :key="language.value" class="choice" :lang="language.value">
						<input v-model="locale" type="radio" name="language" :value="language.value" class="sr-only" />
						{{ language.name }}
					</label>
				</div>
			</fieldset>
		</div>
	</dialog>
</template>

<style scoped>
	.details {
		margin: 0 0 0 auto;
		width: min(26rem, 100vw);
		height: 100dvh;
		max-height: none;
		max-width: none;
		background: hsl(var(--card));
		color: hsl(var(--card-foreground));
	}

	.details::backdrop {
		background: hsl(222 48% 10% / 0.5);
	}

	.details[open] {
		animation: slide-in 220ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	@keyframes slide-in {
		from {
			transform: translateX(2rem);
			opacity: 0;
		}
	}

	.choices {
		display: flex;
		gap: 0.25rem;
	}

	.choice {
		display: flex;
		flex: 1;
		min-height: 48px;
		align-items: center;
		justify-content: center;
		border-radius: 999px;
		background: hsl(var(--muted));
		font-size: 1.0625rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 180ms ease-out;
	}

	.choice:hover {
		background: hsl(var(--accent));
	}

	.choice:has(:checked) {
		background: hsl(var(--ink));
		color: hsl(var(--primary-foreground));
	}

	.choice:has(:focus-visible) {
		outline: 3px solid hsl(var(--ring));
		outline-offset: 2px;
	}

	@media (prefers-reduced-motion: reduce) {
		.details[open] {
			animation: none;
		}
	}
</style>
