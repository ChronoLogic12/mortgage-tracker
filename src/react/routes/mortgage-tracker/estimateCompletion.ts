import type { DerivedEntry } from "./deriveDifference"

export type CompletionEstimate = {
	estimatedCompletionDate: Date | null
	monthsRemaining: number | null
	monthlyPayment: number | null
	projectionPoints: { date: Date; value: number }[] | null
}

export function estimateCompletion(
	entries: DerivedEntry[],
	annualRatePercent: number | null,
): CompletionEstimate {
	const realEntries = entries.filter((e) => e.totalRemaining != null)
	const latest = realEntries[realEntries.length - 1]

	if (!latest || latest.totalRemaining == null) {
		return { estimatedCompletionDate: null, monthsRemaining: null, monthlyPayment: null, projectionPoints: null }
	}

	if (annualRatePercent != null && annualRatePercent > 0) {
		return amortizedEstimate(entries, latest, annualRatePercent)
	}

	return linearEstimate(entries, latest)
}

function linearEstimate(
	entries: DerivedEntry[],
	latest: DerivedEntry,
): CompletionEstimate {
	const usable = entries.filter((e) => e.differenceToPrevious != null && !e.followsGap)

	if (usable.length < 2 || latest.totalRemaining == null) {
		return { estimatedCompletionDate: null, monthsRemaining: null, monthlyPayment: null, projectionPoints: null }
	}

	const avg = usable.reduce((sum, e) => sum + e.differenceToPrevious!, 0) / usable.length
	if (avg <= 0) {
		return { estimatedCompletionDate: null, monthsRemaining: null, monthlyPayment: null, projectionPoints: null }
	}

	const projectionPoints = buildLinearProjection(latest, avg)
	const monthsRemaining = projectionPoints.length
	const estimatedCompletionDate = projectionPoints[projectionPoints.length - 1]?.date ?? null

	return { estimatedCompletionDate, monthsRemaining, monthlyPayment: avg, projectionPoints }
}

function amortizedEstimate(
	entries: DerivedEntry[],
	latest: DerivedEntry,
	annualRatePercent: number,
): CompletionEstimate {
	const monthlyRate = annualRatePercent / 100 / 12

	// Back-calculate implied monthly payment from each consecutive real pair
	const payments: number[] = []
	for (let i = 1; i < entries.length; i++) {
		const curr = entries[i]
		const prev = entries[i - 1]
		if (
			curr.differenceToPrevious != null &&
			!curr.followsGap &&
			prev.totalRemaining != null
		) {
			payments.push(curr.differenceToPrevious + prev.totalRemaining * monthlyRate)
		}
	}

	if (payments.length === 0 || latest.totalRemaining == null) {
		return { estimatedCompletionDate: null, monthsRemaining: null, monthlyPayment: null, projectionPoints: null }
	}

	const monthlyPayment = payments.reduce((s, p) => s + p, 0) / payments.length

	// Simulate amortization
	const projectionPoints: { date: Date; value: number }[] = []
	let principal = latest.totalRemaining
	const cursor = new Date(latest.date)
	const MAX_MONTHS = 1200 // 100-year safety cap

	while (principal > 0 && projectionPoints.length < MAX_MONTHS) {
		const interest = principal * monthlyRate
		if (interest >= monthlyPayment) break // payment doesn't cover interest
		principal = Math.max(0, principal - (monthlyPayment - interest))
		cursor.setMonth(cursor.getMonth() + 1)
		projectionPoints.push({ date: new Date(cursor), value: principal })
	}

	if (projectionPoints.length === 0) {
		return { estimatedCompletionDate: null, monthsRemaining: null, monthlyPayment, projectionPoints: null }
	}

	const estimatedCompletionDate = projectionPoints[projectionPoints.length - 1].date
	return {
		estimatedCompletionDate,
		monthsRemaining: projectionPoints.length,
		monthlyPayment,
		projectionPoints,
	}
}

function buildLinearProjection(
	latest: DerivedEntry,
	avgReduction: number,
): { date: Date; value: number }[] {
	const points: { date: Date; value: number }[] = []
	let remaining = latest.totalRemaining!
	const cursor = new Date(latest.date)

	while (remaining > 0) {
		cursor.setMonth(cursor.getMonth() + 1)
		remaining = Math.max(0, remaining - avgReduction)
		points.push({ date: new Date(cursor), value: remaining })
	}
	return points
}
