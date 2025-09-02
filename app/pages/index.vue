<script lang="ts" setup>
	import { ref, computed } from 'vue'
	import { Card, CardContent } from '@/components/ui/card'
	import { Badge } from '@/components/ui/badge'
	import { Button } from '@/components/ui/button'

	// Mock data for the sensor
	const deviceName = ref('Home')
	const isOnline = ref(true)
	const lastUpdated = ref('Just now')
	const currentTemp = ref(30.72)
	const currentHumidity = ref(63.96)
	const avgTemp = ref(30.12)

	// Mock historical data for charts
	const temperatureData = ref([
		25.5, 25.8, 26.2, 27.1, 28.3, 29.8, 30.1, 30.5, 30.8, 30.7, 30.6, 30.4, 30.3, 30.5, 30.7, 30.8, 30.9, 31.1, 31.2,
		30.9, 30.7, 30.5, 30.4, 30.6
	])

	const humidityData = ref([
		45.2, 46.8, 48.3, 49.7, 51.2, 52.8, 54.1, 55.9, 57.3, 58.8, 60.2, 61.5, 62.1, 62.8, 63.2, 63.5, 63.8, 63.9, 63.7,
		63.6, 63.4, 63.2, 63.1, 63.9
	])

	const activeTimeframe = ref('1D')
	const timeframes = ['Live', '1H', '6H', '1D', '1W', '1M']

	// Computed values for progress circles
	const tempProgress = computed(() => (currentTemp.value / 40) * 100) // Assuming max temp of 40°C for better visual range
	const humidityProgress = computed(() => currentHumidity.value) // Humidity is already in percentage

	// Circle calculations
	const circleRadius = 45
	const circumference = 2 * Math.PI * circleRadius

	// Mock time labels for charts
	const timeLabels = ['01:00', '06:00', '11:00', '16:00', '21:00']
</script>

<template>
	<div class="min-h-screen bg-gray-900 p-4 text-white">
		<!-- Header -->
		<header class="mb-6 flex items-center justify-between">
			<div class="flex items-center gap-4">
				<button class="p-2">
					<Icon name="ic:baseline-menu" class="h-6 w-6" />
				</button>
				<h1 class="text-2xl font-semibold">{{ deviceName }}</h1>
				<Badge v-if="isOnline" variant="secondary" class="bg-green-600 text-white">
					<div class="mr-2 h-2 w-2 rounded-full bg-green-400" />
					Online
				</Badge>
			</div>

			<div class="flex items-center gap-4">
				<button class="p-2">
					<Icon name="ic:baseline-notifications" class="h-6 w-6" />
				</button>
				<button class="p-2">
					<Icon name="ic:baseline-info" class="h-6 w-6" />
				</button>
				<button class="p-2">
					<Icon name="ic:baseline-add" class="h-6 w-6" />
				</button>
			</div>
		</header>

		<!-- Status and Current Values -->
		<div class="mb-8 flex items-center gap-6">
			<div class="flex items-center gap-2 text-gray-400">
				<Icon name="ic:baseline-access-time" class="h-4 w-4" />
				<span class="text-sm">{{ lastUpdated }}</span>
			</div>

			<div class="flex items-center gap-2 text-orange-400">
				<Icon name="ic:baseline-thermostat" class="h-5 w-5" />
				<span class="text-lg font-semibold">{{ currentTemp }}°C</span>
			</div>

			<div class="flex items-center gap-2 text-blue-400">
				<Icon name="ic:baseline-water-drop" class="h-5 w-5" />
				<span class="text-lg font-semibold">{{ currentHumidity }}%</span>
			</div>
		</div>

		<!-- Progress Circles -->
		<div class="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
			<!-- Temperature Circle -->
			<Card class="border-gray-700 bg-gray-800">
				<CardContent class="p-6">
					<div class="text-center">
						<h3 class="mb-4 text-sm text-gray-400">Temp</h3>
						<div class="relative mx-auto mb-4 h-32 w-32">
							<!-- Circular progress background -->
							<svg class="h-32 w-32 -rotate-90 transform" viewBox="0 0 100 100">
								<!-- Background circle -->
								<circle cx="50" cy="50" r="45" stroke="rgb(75, 85, 99)" stroke-width="8" fill="none" />
								<!-- Progress circle -->
								<circle
									cx="50"
									cy="50"
									r="45"
									stroke="rgb(251, 146, 60)"
									stroke-width="8"
									fill="none"
									stroke-linecap="round"
									:stroke-dasharray="circumference"
									:stroke-dashoffset="circumference - (tempProgress / 100) * circumference"
									class="transition-all duration-300"
								/>
							</svg>
							<div class="absolute inset-0 flex items-center justify-center">
								<span class="text-2xl font-semibold text-orange-400">{{ currentTemp }}°</span>
							</div>
						</div>
						<div class="flex justify-between text-xs text-gray-500">
							<span>0</span>
							<span>100</span>
						</div>
					</div>
				</CardContent>
			</Card>

			<!-- Humidity Circle -->
			<Card class="border-gray-700 bg-gray-800">
				<CardContent class="p-6">
					<div class="text-center">
						<h3 class="mb-4 text-sm text-gray-400">Humidity</h3>
						<div class="relative mx-auto mb-4 h-32 w-32">
							<!-- Circular progress background -->
							<svg class="h-32 w-32 -rotate-90 transform" viewBox="0 0 100 100">
								<!-- Background circle -->
								<circle cx="50" cy="50" r="45" stroke="rgb(75, 85, 99)" stroke-width="8" fill="none" />
								<!-- Progress circle -->
								<circle
									cx="50"
									cy="50"
									r="45"
									stroke="rgb(59, 130, 246)"
									stroke-width="8"
									fill="none"
									stroke-linecap="round"
									:stroke-dasharray="circumference"
									:stroke-dashoffset="circumference - (humidityProgress / 100) * circumference"
									class="transition-all duration-300"
								/>
							</svg>
							<div class="absolute inset-0 flex items-center justify-center">
								<span class="text-2xl font-semibold text-blue-400">{{ currentHumidity }}%</span>
							</div>
						</div>
						<div class="flex justify-between text-xs text-gray-500">
							<span>0</span>
							<span>100</span>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>

		<!-- Temperature Chart -->
		<Card class="mb-6 border-gray-700 bg-gray-800">
			<CardContent class="p-6">
				<div class="mb-4 flex items-center justify-between">
					<h3 class="text-lg font-semibold text-gray-300">Temperature</h3>
					<Icon name="ic:baseline-thermostat" class="h-5 w-5 text-orange-400" />
				</div>

				<!-- Simple line chart visualization -->
				<div class="relative mb-4 h-32">
					<svg class="h-full w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
						<polyline
							:points="
								temperatureData
									.map((temp, index) => `${(index / (temperatureData.length - 1)) * 400},${100 - ((temp - 24) / 8) * 100}`)
									.join(' ')
							"
							fill="none"
							stroke="rgb(251, 146, 60)"
							stroke-width="2"
							class="drop-shadow-sm"
						/>
					</svg>
				</div>

				<!-- Time labels -->
				<div class="mb-4 flex justify-between text-xs text-gray-500">
					<span v-for="label in timeLabels" :key="label">{{ label }}</span>
				</div>

				<!-- Time frame buttons -->
				<div class="flex gap-2">
					<Button
						v-for="timeframe in timeframes"
						:key="timeframe"
						:variant="activeTimeframe === timeframe ? 'default' : 'ghost'"
						size="sm"
						:class="activeTimeframe === timeframe ? 'bg-green-600 hover:bg-green-700' : 'text-gray-400 hover:text-white'"
						@click="activeTimeframe = timeframe"
					>
						{{ timeframe }}
					</Button>
				</div>
			</CardContent>
		</Card>

		<!-- Humidity Chart -->
		<Card class="mb-6 border-gray-700 bg-gray-800">
			<CardContent class="p-6">
				<div class="mb-4 flex items-center justify-between">
					<h3 class="text-lg font-semibold text-gray-300">Humidity</h3>
					<Icon name="ic:baseline-water-drop" class="h-5 w-5 text-blue-400" />
				</div>

				<!-- Simple line chart visualization -->
				<div class="relative mb-4 h-32">
					<svg class="h-full w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
						<polyline
							:points="
								humidityData
									.map((humidity, index) => `${(index / (humidityData.length - 1)) * 400},${100 - ((humidity - 40) / 25) * 100}`)
									.join(' ')
							"
							fill="none"
							stroke="rgb(59, 130, 246)"
							stroke-width="2"
							class="drop-shadow-sm"
						/>
					</svg>
				</div>

				<!-- Time labels -->
				<div class="mb-4 flex justify-between text-xs text-gray-500">
					<span v-for="label in timeLabels" :key="label">{{ label }}</span>
				</div>

				<!-- Time frame buttons -->
				<div class="flex gap-2">
					<Button
						v-for="timeframe in timeframes"
						:key="timeframe"
						:variant="activeTimeframe === timeframe ? 'default' : 'ghost'"
						size="sm"
						:class="activeTimeframe === timeframe ? 'bg-green-600 hover:bg-green-700' : 'text-gray-400 hover:text-white'"
						@click="activeTimeframe = timeframe"
					>
						{{ timeframe }}
					</Button>
				</div>
			</CardContent>
		</Card>

		<!-- Footer Summary -->
		<Card class="border-gray-700 bg-gray-800">
			<CardContent class="p-6">
				<div class="flex items-center justify-between">
					<div>
						<h3 class="text-lg font-semibold text-green-400">Temperature</h3>
						<p class="text-sm text-gray-400">AVG LAST MONTH</p>
					</div>
					<div class="text-right">
						<span class="text-2xl font-semibold text-green-400">{{ avgTemp }}°C</span>
					</div>
					<Button variant="ghost" size="sm" class="text-gray-400">
						<Icon name="ic:baseline-open-in-new" class="h-4 w-4" />
					</Button>
				</div>
			</CardContent>
		</Card>
	</div>
</template>

<style lang="scss" scoped>
	/* Additional custom styles if needed */
	.progress-circle {
		transition: stroke-dashoffset 0.5s ease-in-out;
	}
</style>
