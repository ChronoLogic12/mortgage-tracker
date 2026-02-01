type WithDate = {
	date: Date;
};

export function interpolateTimeSeries<T extends WithDate, K extends keyof T>(
	data: readonly T[],
	valueKey: K,
	isMissing: (value: T[K]) => boolean = (v) => v === 0,
): T[] {
	const sorted = [...data].sort((a, b) => a.date.getTime() - b.date.getTime());

	const result = [...sorted];

	for (let i = 0; i < result.length; i++) {
		if (!isMissing(result[i][valueKey])) continue;

		// find previous known
		let prevIndex = i - 1;
		while (prevIndex >= 0 && isMissing(result[prevIndex][valueKey])) {
			prevIndex--;
		}

		// find next known
		let nextIndex = i + 1;
		while (nextIndex < result.length && isMissing(result[nextIndex][valueKey])) {
			nextIndex++;
		}

		if (prevIndex < 0 || nextIndex >= result.length) continue;

		const prev = result[prevIndex][valueKey] as number;
		const next = result[nextIndex][valueKey] as number;

		const steps = nextIndex - prevIndex;
		const stepValue = (next - prev) / steps;

		result[i] = {
			...result[i],
			[valueKey]: prev + stepValue * (i - prevIndex),
		};
	}

	return result;
}
