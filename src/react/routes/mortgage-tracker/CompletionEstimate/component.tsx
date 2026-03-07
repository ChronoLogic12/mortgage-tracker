import Box from "@mui/material/Box"
import InputAdornment from "@mui/material/InputAdornment"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { estimateCompletion } from "../estimateCompletion"
import type { CompletionEstimateProps } from "./props"

const fmtCurrency = (value: number) =>
	`£${value.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`

const CompletionEstimateComponent = ({ entries, interestRate, onRateChange }: CompletionEstimateProps) => {
	const { estimatedCompletionDate, monthsRemaining, monthlyPayment } =
		estimateCompletion(entries, interestRate)

	const handleRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const raw = e.target.value
		if (raw === "") {
			onRateChange(null)
			return
		}
		const parsed = parseFloat(raw)
		if (!isNaN(parsed) && parsed >= 0) onRateChange(parsed)
	}

	return (
		<Box
			sx={{
				mt: 2,
				mx: 20,
				p: 3,
				borderRadius: 2,
				border: "1px solid",
				borderColor: "divider",
				display: "flex",
				gap: 6,
				flexWrap: "wrap",
				alignItems: "flex-end",
			}}>
			<Box>
				<Typography variant="overline" color="text.secondary">
					Interest Rate
				</Typography>
				<TextField
					size="small"
					type="number"
					value={interestRate ?? ""}
					onChange={handleRateChange}
					placeholder="e.g. 4.5"
					slotProps={{
						input: { endAdornment: <InputAdornment position="end">%</InputAdornment> },
						htmlInput: { min: 0, max: 20, step: 0.1 },
					}}
					sx={{ display: "block", width: 120, mt: 0.5 }}
				/>
			</Box>

			<Box>
				<Typography variant="overline" color="text.secondary">
					Estimated Completion
				</Typography>
				<Typography variant="h6">
					{estimatedCompletionDate
						? estimatedCompletionDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" })
						: "Not enough data"}
				</Typography>
			</Box>

			{monthlyPayment != null && (
				<Box>
					<Typography variant="overline" color="text.secondary">
						{interestRate ? "Est. Monthly Payment" : "Avg Monthly Reduction"}
					</Typography>
					<Typography variant="h6">{fmtCurrency(monthlyPayment)}</Typography>
				</Box>
			)}

			{monthsRemaining != null && (
				<Box>
					<Typography variant="overline" color="text.secondary">
						Months Remaining
					</Typography>
					<Typography variant="h6">
						{monthsRemaining}{" "}
						<Typography component="span" color="text.secondary" variant="body2">
							(~{(monthsRemaining / 12).toFixed(1)} yrs)
						</Typography>
					</Typography>
				</Box>
			)}
		</Box>
	)
}

export default CompletionEstimateComponent
