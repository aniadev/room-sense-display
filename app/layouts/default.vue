<script lang="ts" setup>
	useHead({
		meta: [
			{
				name: 'description',
				content: 'Current temperature and humidity of one room, and how they changed over the day, week and month.'
			},
			{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }
		]
	})
</script>

<template>
	<main>
		<slot />
	</main>
</template>
