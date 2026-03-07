import { useState } from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import HeaderComponent from "../../../common/components/Header";
import TotalRemainingMortgageChart from "./TotalRemainingMortgageChart";
import MonthlyDifferenceChart from "./MonthlyDifferenceChart";
import DataEntrySection from "./DataEntrySection";
import CompletionEstimate from "./CompletionEstimate";
import { useMortgageData } from "./hooks";

const RATE_STORAGE_KEY = "mortgage-tracker-interest-rate"

function loadStoredRate(): number | null {
	const stored = localStorage.getItem(RATE_STORAGE_KEY)
	if (stored == null) return null
	const parsed = parseFloat(stored)
	return isNaN(parsed) ? null : parsed
}

export const MortgageTracker = () => {
	const { entries, loading, error, saveEntry, deleteEntry } = useMortgageData();
	const isWide = useMediaQuery("(min-width:1200px)");
	const isExtraWide = useMediaQuery("(min-width:1600px)");
	const chartWidth = isExtraWide ? 820 : isWide ? 640 : 780;
	const [interestRate, setInterestRate] = useState<number | null>(loadStoredRate)

	const handleRateChange = (rate: number | null) => {
		setInterestRate(rate)
		if (rate == null) {
			localStorage.removeItem(RATE_STORAGE_KEY)
		} else {
			localStorage.setItem(RATE_STORAGE_KEY, String(rate))
		}
	}

	return (
		<div>
			<HeaderComponent pageTitle="Mortgage Tracker" />

			{loading && <CircularProgress sx={{ m: 4 }} />}

			{error && (
				<Typography color="error" sx={{ m: 4 }}>
					{error}
				</Typography>
			)}

			{!loading && !error && (
				<>
					<Box
						sx={{
							display: "flex",
							flexDirection: isWide ? "row" : "column",
							justifyContent: "center",
							alignItems: "center",
							gap: 2,
							px: 2,
							mt: 20,
						}}>
						<TotalRemainingMortgageChart data={entries} width={chartWidth} interestRate={interestRate} />
						<MonthlyDifferenceChart data={entries} width={chartWidth} />
					</Box>
					<CompletionEstimate entries={entries} interestRate={interestRate} onRateChange={handleRateChange} />
					<DataEntrySection entries={entries} onSave={saveEntry} onDelete={deleteEntry} />
				</>
			)}
		</div>
	);
};
