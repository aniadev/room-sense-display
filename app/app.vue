<script setup lang="ts">
	// The system bar around an installed app takes the sky of the edition on screen.
	const colorMode = useColorMode()
	useHead({
		meta: [{ name: 'theme-color', content: () => (colorMode.value === 'dark' ? '#161e41' : '#bfe3ee') }]
	})
</script>

<template>
	<NuxtPwaManifest />
	<NuxtLayout>
		<NuxtPage />
	</NuxtLayout>
</template>

<style lang="scss">
	html {
		scroll-behavior: smooth;
	}
</style>
