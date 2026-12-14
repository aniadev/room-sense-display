const en = {
	temperature: 'Temperature',
	humidity: 'Humidity',
	status: {
		loading: 'Connecting',
		online: 'Online',
		offline: 'Sensor offline',
		disconnected: 'Connection lost',
		unavailable: 'No data'
	},
	justNow: 'Just now',
	lastReading: 'Last reading {time}',
	average30: '30-day average',
	high: { raw: 'High', '1w': 'Highest hour', '1m': 'Highest day' },
	low: { raw: 'Low', '1w': 'Lowest hour', '1m': 'Lowest day' },
	noReadings: 'No readings',
	now: 'Now',
	clock: 'Clock',
	range: 'Time range',
	ranges: { live: 'Live', '1h': '1H', '6h': '6H', '1d': '1D', '1w': '1W', '1m': '1M' },
	rangeNames: {
		live: 'Last 15 minutes',
		'1h': 'Last hour',
		'6h': 'Last 6 hours',
		'1d': 'Last 24 hours',
		'1w': 'Last 7 days',
		'1m': 'Last 30 days'
	},
	scrub: 'Earlier readings',
	emptyRange: 'No readings in this time range.',
	historyFailed: 'Could not load the history.',
	retry: 'Try again',
	problems: {
		unconfigured: {
			title: 'No sensor connected yet',
			body: 'Set NUXT_THINGSPEAK_CHANNEL_ID and NUXT_THINGSPEAK_READ_API_KEY in the .env file, then restart the server.'
		},
		denied: {
			title: 'ThingSpeak refused the request',
			body: 'Check the channel ID and the Read API Key in the .env file, then restart the server.'
		},
		unreachable: {
			title: 'Cannot reach the sensor data',
			body: 'ThingSpeak is not answering. This screen keeps trying on its own.'
		},
		empty: {
			title: 'No readings yet',
			body: 'The channel is connected but has not received a temperature or humidity value.'
		}
	},
	details: 'Sensor details',
	close: 'Close',
	channel: 'ThingSpeak channel',
	interval: 'Typical interval',
	updated: 'Last reading',
	appearance: 'Appearance',
	appearances: { system: 'Auto', light: 'Day', dark: 'Night' },
	language: 'Language'
}

type Copy = typeof en

const vi: Copy = {
	temperature: 'Nhiệt độ',
	humidity: 'Độ ẩm',
	status: {
		loading: 'Đang kết nối',
		online: 'Trực tuyến',
		offline: 'Cảm biến ngoại tuyến',
		disconnected: 'Mất kết nối',
		unavailable: 'Không có dữ liệu'
	},
	justNow: 'Vừa cập nhật',
	lastReading: 'Số đo gần nhất {time}',
	average30: 'Trung bình 30 ngày',
	high: { raw: 'Cao nhất', '1w': 'Giờ cao nhất', '1m': 'Ngày cao nhất' },
	low: { raw: 'Thấp nhất', '1w': 'Giờ thấp nhất', '1m': 'Ngày thấp nhất' },
	noReadings: 'Không có số đo',
	now: 'Bây giờ',
	clock: 'Đồng hồ',
	range: 'Khoảng thời gian',
	ranges: { live: 'Live', '1h': '1 giờ', '6h': '6 giờ', '1d': '1 ngày', '1w': '1 tuần', '1m': '1 tháng' },
	rangeNames: {
		live: '15 phút qua',
		'1h': '1 giờ qua',
		'6h': '6 giờ qua',
		'1d': '24 giờ qua',
		'1w': '7 ngày qua',
		'1m': '30 ngày qua'
	},
	scrub: 'Các số đo trước đó',
	emptyRange: 'Không có số đo nào trong khoảng thời gian này.',
	historyFailed: 'Không tải được lịch sử đo.',
	retry: 'Thử lại',
	problems: {
		unconfigured: {
			title: 'Chưa kết nối cảm biến',
			body:
				'Khai báo NUXT_THINGSPEAK_CHANNEL_ID và NUXT_THINGSPEAK_READ_API_KEY trong file .env, sau đó khởi động lại server.'
		},
		denied: {
			title: 'ThingSpeak từ chối yêu cầu',
			body: 'Kiểm tra channel ID và Read API Key trong file .env, sau đó khởi động lại server.'
		},
		unreachable: {
			title: 'Không truy cập được dữ liệu cảm biến',
			body: 'ThingSpeak không phản hồi. Màn hình này sẽ tự động thử lại.'
		},
		empty: { title: 'Chưa có số đo', body: 'Channel đã kết nối nhưng chưa nhận được giá trị nhiệt độ hoặc độ ẩm nào.' }
	},
	details: 'Chi tiết cảm biến',
	close: 'Đóng',
	channel: 'Channel ThingSpeak',
	interval: 'Khoảng cách giữa các lần đo',
	updated: 'Số đo gần nhất',
	appearance: 'Giao diện',
	appearances: { system: 'Tự động', light: 'Ngày', dark: 'Đêm' },
	language: 'Ngôn ngữ'
}

export type Locale = 'en' | 'vi'

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/** Interface text and number, date and duration formats for the chosen language. English by default. */
export function useCopy() {
	const stored = useCookie<string>('locale', { default: () => 'en', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
	const locale = computed<Locale>({
		get: () => (stored.value === 'vi' ? 'vi' : 'en'),
		set: value => (stored.value = value)
	})
	const copy = computed(() => (locale.value === 'vi' ? vi : en))
	const tag = computed(() => (locale.value === 'vi' ? 'vi-VN' : 'en-GB'))

	const formats = computed(() => ({
		one: new Intl.NumberFormat(tag.value, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
		whole: new Intl.NumberFormat(tag.value, { maximumFractionDigits: 0 }),
		axis: new Intl.NumberFormat(tag.value, { maximumFractionDigits: 1 }),
		clock: new Intl.DateTimeFormat(tag.value, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
		day: new Intl.DateTimeFormat(tag.value, { weekday: 'short' }),
		date: new Intl.DateTimeFormat(tag.value, { day: 'numeric', month: 'numeric' }),
		relative: new Intl.RelativeTimeFormat(tag.value, { numeric: 'always', style: 'short' })
	}))

	/** -0.04 rounds to "-0.0"; adding zero after rounding drops the sign. */
	const temperature = (value: number) => formats.value.one.format(Math.round(value * 10) / 10 + 0)
	const humidity = (value: number) => formats.value.whole.format(value)
	const axisNumber = (value: number) => formats.value.axis.format(value)
	const clock = (at: number) => formats.value.clock.format(at)

	/** Clock time today, date and clock time otherwise. */
	const moment = (at: number, now = Date.now()) =>
		new Date(at).toDateString() === new Date(now).toDateString()
			? clock(at)
			: `${formats.value.date.format(at)} ${clock(at)}`

	/** A clock time from another day names that day, so "11:15" never reads as later today. */
	function when(at: number, spanMs: number, now = Date.now()) {
		if (spanMs > 8 * DAY) return formats.value.date.format(at)
		const isToday = new Date(at).toDateString() === new Date(now).toDateString()
		return isToday ? clock(at) : `${formats.value.day.format(at)} ${clock(at)}`
	}

	function tick(at: number, spanMs: number) {
		if (spanMs <= 2 * DAY) return clock(at)
		return spanMs <= 8 * DAY ? formats.value.day.format(at) : formats.value.date.format(at)
	}

	function ago(ageMs: number) {
		if (ageMs < MINUTE) return copy.value.justNow
		if (ageMs < HOUR) return formats.value.relative.format(-Math.floor(ageMs / MINUTE), 'minute')
		if (ageMs < DAY) return formats.value.relative.format(-Math.floor(ageMs / HOUR), 'hour')
		return formats.value.relative.format(-Math.floor(ageMs / DAY), 'day')
	}

	function duration(ms: number) {
		const unit = ms < MINUTE ? 'second' : 'minute'
		const amount = Math.max(1, Math.round(ms / (unit === 'second' ? 1000 : MINUTE)))
		return new Intl.NumberFormat(tag.value, { style: 'unit', unit, unitDisplay: 'long' }).format(amount)
	}

	return { locale, copy, temperature, humidity, axisNumber, clock, moment, when, tick, ago, duration }
}
