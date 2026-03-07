export const calculateScale = (values: (number | null)[]): [number, number, number] => {
	const known = values.filter((v): v is number => v !== null)
	const min = Math.min(...known)
	const max = Math.max(...known)
	const padding = (max - min) * 0.1
	return [min, max, padding]
}
