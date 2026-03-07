export type InterpolatedPoint<T> = T & { interpolated: boolean }

type WithDate = {
	date: Date
}

export function interpolateTimeSeries<T extends WithDate>(
	data: readonly (T & { totalRemaining: number | null })[],
): InterpolatedPoint<T & { totalRemaining: number | null }>[] {
	const sorted = [...data].sort((a, b) => a.date.getTime() - b.date.getTime())

	const result: InterpolatedPoint<T & { totalRemaining: number | null }>[] = sorted.map((d) => ({
		...d,
		interpolated: d.totalRemaining === null,
	}))

	for (let i = 0; i < result.length; i++) {
		if (result[i].totalRemaining !== null) continue

		let prevIndex = i - 1
		while (prevIndex >= 0 && result[prevIndex].totalRemaining === null) prevIndex--

		let nextIndex = i + 1
		while (nextIndex < result.length && result[nextIndex].totalRemaining === null) nextIndex++

		if (prevIndex < 0 || nextIndex >= result.length) continue

		const prev = result[prevIndex].totalRemaining as number
		const next = result[nextIndex].totalRemaining as number
		const steps = nextIndex - prevIndex
		const stepValue = (next - prev) / steps

		result[i] = {
			...result[i],
			totalRemaining: prev + stepValue * (i - prevIndex),
		}
	}

	return result
}
