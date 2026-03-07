import { useMemo } from "react"
import type { DerivedEntry } from "../deriveDifference"
import { interpolateTimeSeries } from "../interpolateTimeSeries"
import { calculateScale } from "../calculateScale"
import { estimateCompletion } from "../estimateCompletion"

export function useTotalRemainingChartData(
	data: DerivedEntry[],
	showProjection: boolean,
	interestRate: number | null,
) {
	return useMemo(() => {
		const interpolated = interpolateTimeSeries(data)

		const historicalDates = interpolated.map((d) => d.date)

		// Solid series: real values only, null for interpolated slots
		const realSeries = interpolated.map((d) =>
			d.interpolated ? null : d.totalRemaining,
		)

		// Dashed series: interpolated values + their boundary real points, null elsewhere
		const estimatedSeries = interpolated.map((d, i) => {
			if (!d.interpolated) {
				const prevIsInterpolated = i > 0 && interpolated[i - 1].interpolated
				const nextIsInterpolated = i < interpolated.length - 1 && interpolated[i + 1].interpolated
				return prevIsInterpolated || nextIsInterpolated ? d.totalRemaining : null
			}
			return d.totalRemaining
		})

		const [min, max, padding] = calculateScale(interpolated.map((d) => d.totalRemaining))

		if (!showProjection) {
			return { dates: historicalDates, realSeries, estimatedSeries, projectionSeries: null, min, max, padding }
		}

		const { projectionPoints } = estimateCompletion(data, interestRate)

		if (!projectionPoints || projectionPoints.length === 0) {
			return { dates: historicalDates, realSeries, estimatedSeries, projectionSeries: null, min, max, padding }
		}

		const realEntries = data.filter((e) => e.totalRemaining != null)
		const lastReal = realEntries[realEntries.length - 1]

		const projectionDates = projectionPoints.map((p) => p.date)
		const projectionValues = projectionPoints.map((p) => p.value)
		const allDates = [...historicalDates, ...projectionDates]
		const nullPad = (len: number) => Array<null>(len).fill(null)

		// Anchor at the last real point so the line connects
		const projectionSeries: (number | null)[] = [
			...nullPad(historicalDates.length - 1),
			lastReal?.totalRemaining ?? null,
			...projectionValues,
		]

		return {
			dates: allDates,
			realSeries: [...realSeries, ...nullPad(projectionDates.length)],
			estimatedSeries: [...estimatedSeries, ...nullPad(projectionDates.length)],
			projectionSeries,
			min: 0,
			max,
			padding,
		}
	}, [data, showProjection, interestRate])
}
