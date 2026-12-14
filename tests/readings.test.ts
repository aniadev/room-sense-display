import { describe, expect, it } from 'vitest'
import { bucketReadings, resolveFields, toReadings } from '../server/utils/normalize'
import { sampleColumns, valueTicks } from '../app/utils/scene'

const at = (minute: number) => Date.UTC(2026, 0, 1, 0, minute)
const iso = (minute: number) => new Date(at(minute)).toISOString()

describe('ThingSpeak feeds', () => {
	it('finds swapped fields by name, including Vietnamese names', () => {
		expect(resolveFields({ id: 1, field1: 'Độ ẩm', field2: 'Nhiệt độ' })).toEqual({ temperature: 2, humidity: 1 })
	})

	it('prefers configured field numbers and ignores blank ones', () => {
		const channel = { id: 1, field1: 'Temperature', field2: 'Humidity' }
		expect(resolveFields(channel, { temperature: 3, humidity: 0 })).toEqual({ temperature: 3, humidity: 2 })
	})

	it('drops failed reads instead of showing them as 0', () => {
		const feeds = [
			{ created_at: iso(0), field1: '0', field2: '0' },
			{ created_at: iso(1), field1: 'nan', field2: null },
			{ created_at: iso(2), field1: '0', field2: '55' }
		]
		expect(toReadings(feeds, { temperature: 1, humidity: 2 })).toEqual([{ at: at(2), temperature: 0, humidity: 55 }])
	})

	it('averages each measure separately and leaves empty slots out', () => {
		const readings = [
			{ at: at(0), temperature: 20, humidity: null },
			{ at: at(2), temperature: 22, humidity: 50 },
			{ at: at(20), temperature: 25, humidity: 60 }
		]
		expect(bucketReadings(readings, 5 * 60_000)).toEqual([
			{ at: at(1), temperature: 21, humidity: 50 },
			{ at: at(20), temperature: 25, humidity: 60 }
		])
	})
})

describe('sampleColumns', () => {
	it('leaves silent periods empty and never overshoots the readings', () => {
		const points = [0, 5, 10, 50, 55, 60].map((minute, i) => ({ at: at(minute), value: [20, 30, 30, 21, 21, 25][i]! }))
		const columns = sampleColumns(points, at(0), at(60), 61, 10 * 60_000)
		expect(columns.slice(16, 45).every(v => v === null)).toBe(true)
		const known = columns.filter(v => v !== null)
		expect(Math.max(...known)).toBeCloseTo(30)
		expect(Math.min(...known)).toBeCloseTo(20)
		expect(columns[60]).toBe(25)
	})
})

describe('valueTicks', () => {
	it('picks round values inside the domain, below zero too', () => {
		expect(valueTicks([25, 32], 4)).toEqual([26, 28, 30, 32])
		expect(valueTicks([-16, -9], 4)).toEqual([-16, -14, -12, -10])
	})
})
