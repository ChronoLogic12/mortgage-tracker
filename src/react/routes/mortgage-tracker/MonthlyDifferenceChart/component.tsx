import Box from "@mui/material/Box"
import { LineChart } from "@mui/x-charts/LineChart"
import { useMonthlyDifferenceChartData } from "./hooks"
import type { MonthlyDifferenceChartProps } from "./props"

const chartSx = {
	"& .MuiChartsAxis-root text": { fill: "#fff" },
	"& .MuiChartsAxis-line": { stroke: "#fff" },
	"& .MuiChartsGrid-line": { stroke: "#fff" },
	"& .MuiChartsLegend-root": { fill: "#fff", color: "#fff" },
	"& .MuiMarkElement-root": { fill: "rgb(232, 168, 41)", stroke: "rgb(232, 168, 41)" },
}

const valueFormatter = (value: number | null) =>
	value != null
		? `£${value.toLocaleString("en-GB", { maximumFractionDigits: 2 })}`
		: "—"

const dateFormatter = (date: Date) =>
	date.toLocaleDateString("en-GB", { month: "short", year: "numeric" })

const MonthlyDifferenceChartComponent = ({ data, width = 700 }: MonthlyDifferenceChartProps) => {
	const { dates, series, max, padding } = useMonthlyDifferenceChartData(data)

	return (
		<Box>
			<LineChart
				id="mortgage-monthly-difference-chart"
				xAxis={[{ data: dates, scaleType: "time", valueFormatter: dateFormatter }]}
				yAxis={[{ min: 0, max: max + padding, label: "£ Difference" }]}
				series={[
					{
						data: series,
						label: "Difference To Previous (£)",
						color: "rgba(253, 183, 45, 0.3)",
						area: true,
						valueFormatter,
					},
				]}
				width={width}
				height={400}
				sx={chartSx}
			/>
		</Box>
	)
}

export default MonthlyDifferenceChartComponent
