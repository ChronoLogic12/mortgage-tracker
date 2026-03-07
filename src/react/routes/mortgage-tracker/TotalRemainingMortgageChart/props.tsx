import type { DerivedEntry } from "../deriveDifference"

export type TotalRemainingMortgageChartProps = {
	data: DerivedEntry[]
	width?: number
	interestRate: number | null
}
