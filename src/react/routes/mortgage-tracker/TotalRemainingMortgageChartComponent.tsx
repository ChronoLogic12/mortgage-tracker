import Box from "@mui/material/Box";
import { LineChart } from "@mui/x-charts/LineChart";
import { mortgageData } from "./data";
import { interpolateTimeSeries } from "./interpolateTimeSeries";
import { calculateTotalRemainingScale } from "./calculateScale";

const chartData = interpolateTimeSeries(mortgageData, "totalRemaining");

const [min, max, padding] = calculateTotalRemainingScale(chartData);

const TotalRemainingMortgageChart = () => {
	return (
		<Box>
			<LineChart
				id="mortgage-total-remaining-chart"
				xAxis={[
					{
						data: chartData.map((d) => d.date),
						scaleType: "time",
						valueFormatter: (date) =>
							date.toLocaleDateString("en-GB", {
								month: "short",
								year: "numeric",
							}),
					},
				]}
				yAxis={[
					{
						min: min - padding,
						max: max + padding,
						label: "£ Remaining",
					},
				]}
				series={[
					{
						data: chartData.map((d) => d.totalRemaining),
						label: "Total Remaining (£)",
						color: "rgba(27, 213, 255, 0.3)",
						area: true,
						valueFormatter: (value) =>
							value != null
								? `£${value.toLocaleString("en-GB", {
										maximumFractionDigits: 2,
									})}`
								: "",
					},
				]}
				width={700}
				height={400}
				sx={{
					"& .MuiChartsAxis-root text": {
						fill: "#fff",
					},
					"& .MuiChartsAxis-line": {
						stroke: "#fff",
					},
					"& .MuiChartsGrid-line": {
						stroke: "#fff",
					},
					"& .MuiChartsLegend-root": {
						fill: "#fff",
						color: "#fff",
					},
				}}
			/>
		</Box>
	);
};

export default TotalRemainingMortgageChart;
