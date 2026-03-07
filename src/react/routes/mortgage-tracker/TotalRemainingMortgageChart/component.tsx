import { useState } from "react"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import { LineChart } from "@mui/x-charts/LineChart"
import { useTotalRemainingChartData } from "./hooks"
import type { TotalRemainingMortgageChartProps } from "./props"

const chartSx = {
	"& .MuiChartsAxis-root text": { fill: "#fff" },
	"& .MuiChartsAxis-line": { stroke: "#fff" },
	"& .MuiChartsGrid-line": { stroke: "#fff" },
	"& .MuiChartsLegend-root": { fill: "#fff", color: "#fff" },
	"& .MuiMarkElement-root": { fill: "rgb(23, 192, 230)", stroke: "rgb(23, 192, 230)" },
}

const valueFormatter = (value: number | null) =>
	value != null ? `£${value.toLocaleString("en-GB", { maximumFractionDigits: 2 })}` : ""

const dateFormatter = (date: Date) =>
	date.toLocaleDateString("en-GB", { month: "short", year: "numeric" })

const TotalRemainingMortgageChartComponent = ({ data, width = 700, interestRate }: TotalRemainingMortgageChartProps) => {
	const [showProjection, setShowProjection] = useState(false)
	const { dates, realSeries, estimatedSeries, projectionSeries, min, max, padding } =
		useTotalRemainingChartData(data, showProjection, interestRate)

	const series = [
		{
			id: "real",
			data: realSeries,
			label: "Total Remaining (£)",
			color: "rgba(27, 213, 255, 0.3)",
			area: true,
			valueFormatter,
		},
		{
			id: "estimated",
			data: estimatedSeries,
			label: "Estimated",
			color: "rgba(27, 213, 255, 0.1)",
			area: true,
			valueFormatter,
			showMark: false,
		},
		...(projectionSeries
			? [
					{
						id: "projection",
						data: projectionSeries,
						label: "Projected",
						color: "rgba(27, 213, 255, 0.08)",
						area: true,
						valueFormatter,
						showMark: false,
					},
			  ]
			: []),
	]

	return (
		<Box>
			<Box sx={{ display: "flex", justifyContent: "flex-end", mb: 0.5 }}>
				<Button
					size="small"
					variant={showProjection ? "contained" : "outlined"}
					onClick={() => setShowProjection((v) => !v)}
					sx={{ fontSize: "0.7rem" }}>
					{showProjection ? "Hide Projection" : "Show Projection"}
				</Button>
			</Box>
			<LineChart
				id="mortgage-total-remaining-chart"
				xAxis={[{ data: dates, scaleType: "time", valueFormatter: dateFormatter }]}
				yAxis={[{
					min: showProjection ? 0 : min - padding,
					max: max + padding,
					label: "£ Remaining",
					valueFormatter: (value: number) => `£${Math.round(value / 1000)}k`,
				}]}
				series={series}
				width={width}
				height={400}
				sx={{
					...chartSx,
					"& .MuiLineElement-series-estimated": {
						strokeDasharray: "6 4",
					},
					"& .MuiLineElement-series-projection": {
						strokeDasharray: "3 5",
					},
				}}
			/>
		</Box>
	)
}

export default TotalRemainingMortgageChartComponent
