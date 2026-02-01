import HeaderComponent from "../../../common/components/Header";
import TotalRemainingMortgageChart from "./totalRemainingMortgageChartComponent";
import MonthlyDifferenceChart from "./MonthlyDifferenceChartComponenet";

export const MortgageTracker = () => {
	return (
		<div>
			<HeaderComponent pageTitle="Charts" />
			<TotalRemainingMortgageChart />
			<MonthlyDifferenceChart />
		</div>
	);
};
