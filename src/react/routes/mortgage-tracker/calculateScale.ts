import type { mortgageData } from "./data";

export const calculateTotalRemainingScale = (chartData: typeof mortgageData) => {
	const values = chartData.map((d) => d.totalRemaining);
	const min = Math.min(...values);
	const max = Math.max(...values);
	const padding = (max - min) * 0.1;

	return [min, max, padding];
};

export const calculateDifferenceToPreviousScale = (chartData: typeof mortgageData) => {
	const values = chartData.map((d) => d.differenceToPrevious);
	const min = Math.min(...values);
	const max = Math.max(...values);
	const padding = (max - min) * 0.1;

	return [min, max, padding];
};
