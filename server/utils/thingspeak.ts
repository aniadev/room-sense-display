import type { FieldMap, ThingSpeakChannel, ThingSpeakFeed } from './normalize'

interface ThingSpeakResponse {
	channel: ThingSpeakChannel
	feeds: ThingSpeakFeed[]
}

const REQUEST_TIMEOUT = 8_000

export function getChannelId() {
	return String(useRuntimeConfig().thingspeak.channelId)
}

/**
 * Reads the channel feed. Errors are rebuilt from scratch because the original
 * message contains the request URL, and with it the read key.
 */
export async function fetchFeed(query: Record<string, string | number>) {
	const { baseUrl, readApiKey, temperatureField, humidityField } = useRuntimeConfig().thingspeak
	const channelId = getChannelId()
	if (!channelId) {
		throw createError({
			statusCode: 503,
			statusMessage: 'ThingSpeak is not configured',
			data: { reason: 'unconfigured' }
		})
	}

	let response: ThingSpeakResponse | -1
	try {
		response = await $fetch<ThingSpeakResponse | -1>(`/channels/${encodeURIComponent(channelId)}/feeds.json`, {
			baseURL: baseUrl,
			query: { ...query, ...(readApiKey ? { api_key: readApiKey } : {}) },
			timeout: REQUEST_TIMEOUT,
			retry: 0
		})
	} catch (error) {
		const status = (error as { statusCode?: number }).statusCode
		console.error(`[thingspeak] request failed (${status ?? 'no response'})`)
		// A private channel answers a missing or wrong key with "-1" and a 400.
		if (status === 400 || status === 401 || status === 403 || status === 404) throw accessDenied()
		throw createError({ statusCode: 502, statusMessage: 'ThingSpeak did not answer', data: { reason: 'unreachable' } })
	}
	if (response === -1 || !response?.channel) throw accessDenied()

	const configured: Partial<FieldMap> = { temperature: Number(temperatureField), humidity: Number(humidityField) }
	const fields = resolveFields(response.channel, configured)
	return { channel: response.channel, readings: toReadings(response.feeds ?? [], fields) }
}

function accessDenied() {
	return createError({
		statusCode: 502,
		statusMessage: 'ThingSpeak refused the channel or key',
		data: { reason: 'denied' }
	})
}
