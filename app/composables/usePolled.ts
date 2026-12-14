/**
 * Loads a URL now, on an interval, and whenever the screen wakes up.
 * Unlike useFetch, a failed refresh keeps the last answer on screen.
 */
export function usePolled<T>(url: MaybeRefOrGetter<string>, intervalMs: MaybeRefOrGetter<number>) {
	const data = shallowRef<T>()
	const reason = ref<string>()
	const pending = ref(true)
	let request: AbortController | undefined

	async function load() {
		request?.abort()
		const controller = (request = new AbortController())
		pending.value = true
		try {
			// Typed as unknown first: resolving every typed route for a dynamic URL is not useful here.
			const answer: unknown = await $fetch<unknown>(toValue(url) as string, { signal: controller.signal, retry: 0 })
			if (controller.signal.aborted) return
			data.value = answer as T
			reason.value = undefined
		} catch (error) {
			if (controller.signal.aborted) return
			// Nitro nests the payload given to createError one level down.
			const body = (error as { data?: { data?: { reason?: string } } }).data
			reason.value = body?.data?.reason ?? 'unreachable'
		}
		pending.value = false
	}

	const visibility = useDocumentVisibility()
	watch(visibility, state => state === 'visible' && load())
	useIntervalFn(() => visibility.value === 'visible' && load(), intervalMs)
	useEventListener('online', load)

	onMounted(load)
	watch(() => toValue(url), load)
	onBeforeUnmount(() => request?.abort())

	return { data, reason, pending, load }
}
