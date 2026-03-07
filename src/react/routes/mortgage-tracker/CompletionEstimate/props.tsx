import type { DerivedEntry } from "../deriveDifference"

export type CompletionEstimateProps = {
	entries: DerivedEntry[]
	interestRate: number | null
	onRateChange: (rate: number | null) => void
}
