import { useMemo } from "react"
import type { DerivedEntry } from "../deriveDifference"
import { calculateScale } from "../calculateScale"

export function useMonthlyDifferenceChartData(data: DerivedEntry[]) {
	return useMemo(() => {
		// Only real, consecutive entries get a differenceToPrevious value
		const known = data.filter((d) => d.totalRemaining !== null)

		const dates = known.map((d) => d.date)

		const series = known.map((d) =>
			d.followsGap ? null : d.differenceToPrevious,
		)

		const [, max, padding] = calculateScale(series)

		return { dates, series, max, padding }
	}, [data])
}
