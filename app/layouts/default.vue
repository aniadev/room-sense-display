<script lang="ts" setup>
	useHead({
		title: 'Room Sense Display',
		meta: [
			{
				name: 'description',
				content:
					'Room Sense Display - A comprehensive solution for monitoring and managing room occupancy and environmental conditions.'
			}
		]
	})
</script>

<template>
	<div class="min-h-[100svh] min-w-[100svw]">
		<slot />
	</div>
</template>

<style lang="scss" scoped></style>
