export type RawEntry = {
	date: string
	totalRemaining: number | null
}

export type DerivedEntry = {
	date: Date
	totalRemaining: number | null
	differenceToPrevious: number | null
	/** True if the previous known value was not the immediately preceding month */
	followsGap: boolean
}

export function deriveDifference(entries: RawEntry[]): DerivedEntry[] {
	const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date))

	const result: DerivedEntry[] = []
	let prevKnownIndex = -1

	for (let i = 0; i < sorted.length; i++) {
		const entry = sorted[i]
		const totalRemaining = entry.totalRemaining

		if (totalRemaining === null) {
			result.push({
				date: new Date(entry.date),
				totalRemaining: null,
				differenceToPrevious: null,
				followsGap: false,
			})
			continue
		}

		let differenceToPrevious: number | null = null
		let followsGap = false

		if (prevKnownIndex >= 0) {
			const prev = sorted[prevKnownIndex]
			differenceToPrevious = (prev.totalRemaining as number) - totalRemaining

			// Check if there were any missing (null) entries between prevKnownIndex and i
			followsGap = i - prevKnownIndex > 1
		}

		prevKnownIndex = i

		result.push({
			date: new Date(entry.date),
			totalRemaining,
			differenceToPrevious,
			followsGap,
		})
	}

	return result
}
