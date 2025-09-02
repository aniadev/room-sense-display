<script lang="ts" setup>
	import { Switch } from '~/components/ui/switch'

	const colorMode = useColorMode()

	const isDark = computed({
		get: () => colorMode.value === 'dark',
		set: (value: boolean) => {
			colorMode.preference = value ? 'dark' : 'light'
		}
	})
</script>

<template>
	<Switch id="color-mode" v-model="isDark" />
</template>

<style lang="scss" scoped></style>
