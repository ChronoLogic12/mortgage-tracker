import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useAddEntryForm, useEditEntryRow } from "./hooks";
import type { DataEntrySectionProps } from "./props";

const formatCurrency = (value: number | null) =>
	value !== null
		? `£${value.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
		: "—";

const formatMonth = (date: Date) =>
	date.toLocaleDateString("en-GB", { month: "short", year: "numeric" });

const toDateKey = (date: Date) => date.toISOString().slice(0, 10);

const DataEntrySectionComponent = ({ entries, onSave, onDelete }: DataEntrySectionProps) => {
	const addForm = useAddEntryForm(onSave);
	const editRow = useEditEntryRow(onSave, onDelete);
	const [pendingDeleteDate, setPendingDeleteDate] = useState<string | null>(null);

	const sortedEntries = [...entries].reverse();

	const handleDeleteClick = (dateKey: string) => setPendingDeleteDate(dateKey);
	const handleDeleteCancel = () => setPendingDeleteDate(null);
	const handleDeleteConfirm = async () => {
		if (!pendingDeleteDate) return;
		await editRow.deleteEntry(pendingDeleteDate);
		setPendingDeleteDate(null);
	};

	const pendingDeleteEntry = pendingDeleteDate
		? entries.find((e) => toDateKey(e.date) === pendingDeleteDate)
		: null;

	return (
		<LocalizationProvider dateAdapter={AdapterDayjs}>
			<Box
				sx={{
					mt: 4,
					mx: 20,
					mb: 6,
					p: 3,
					borderRadius: 2,
					border: "1px solid",
					borderColor: "divider",
				}}>
				<Typography variant="h6" gutterBottom>
					Add New Entry
				</Typography>

				<Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
					<DatePicker
						label="Month"
						views={["month", "year"]}
						value={addForm.month}
						onChange={addForm.setMonth}
						slotProps={{ textField: { size: "small" } }}
					/>
					<TextField
						label="Total Remaining (£)"
						size="small"
						value={addForm.totalRemaining}
						onChange={(e) => addForm.setTotalRemaining(e.target.value)}
						inputProps={{ inputMode: "decimal" }}
					/>
					<Button
						variant="contained"
						onClick={addForm.handleSubmit}
						disabled={!addForm.isValid || addForm.submitting}>
						Add
					</Button>
				</Stack>

				{addForm.error && (
					<Typography color="error" variant="body2">
						{addForm.error}
					</Typography>
				)}

				<Divider sx={{ my: 3 }} />

				<Typography variant="h6" gutterBottom>
					History
				</Typography>

				<Table size="small">
					<TableHead>
						<TableRow>
							<TableCell>Month</TableCell>
							<TableCell align="right">Total Remaining</TableCell>
							<TableCell align="right">Reduction</TableCell>
							<TableCell align="center">Actions</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{sortedEntries.map((entry, index) => {
							const dateKey = toDateKey(entry.date);
							const isEditing = editRow.editingDate === dateKey;
							const isEditable = index < 6;

							return (
								<TableRow key={dateKey}>
									<TableCell>{formatMonth(entry.date)}</TableCell>

									<TableCell align="right">
										{isEditing ? (
											<TextField
												size="small"
												value={editRow.editValue}
												onChange={(e) => editRow.setEditValue(e.target.value)}
												inputProps={{ inputMode: "decimal" }}
												sx={{ width: 140 }}
											/>
										) : (
											formatCurrency(entry.totalRemaining)
										)}
									</TableCell>

									<TableCell align="right">
										{entry.followsGap ? (
											<Tooltip title="Previous consecutive value not available">
												<Typography variant="body2" color="text.secondary">
													—
												</Typography>
											</Tooltip>
										) : (
											formatCurrency(entry.differenceToPrevious)
										)}
									</TableCell>

									<TableCell align="center">
										{isEditing ? (
											<Stack direction="row" justifyContent="center">
												<IconButton
													size="small"
													onClick={editRow.saveEdit}
													disabled={editRow.submitting}
													color="success">
													<CheckIcon fontSize="small" />
												</IconButton>
												<IconButton size="small" onClick={editRow.cancelEdit} color="error">
													<CloseIcon fontSize="small" />
												</IconButton>
											</Stack>
										) : isEditable ? (
											<Stack direction="row" justifyContent="center">
												<IconButton
													size="small"
													onClick={() => editRow.startEdit(dateKey, entry.totalRemaining)}>
													<EditIcon fontSize="small" />
												</IconButton>
												<IconButton
													size="small"
													color="error"
													disabled={editRow.submitting}
													onClick={() => handleDeleteClick(dateKey)}>
													<DeleteIcon fontSize="small" />
												</IconButton>
											</Stack>
										) : null}
									</TableCell>
								</TableRow>
							);
						})}
					</TableBody>
				</Table>

				{editRow.error && (
					<Typography color="error" variant="body2" sx={{ mt: 1 }}>
						{editRow.error}
					</Typography>
				)}
			</Box>

			<Dialog open={pendingDeleteDate !== null} onClose={handleDeleteCancel}>
				<DialogTitle>Delete entry?</DialogTitle>
				<DialogContent>
					<DialogContentText>
						{pendingDeleteEntry
							? `Are you sure you want to delete the entry for ${formatMonth(pendingDeleteEntry.date)}? This cannot be undone.`
							: "Are you sure you want to delete this entry? This cannot be undone."}
					</DialogContentText>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleDeleteCancel}>Cancel</Button>
					<Button
						onClick={handleDeleteConfirm}
						color="error"
						variant="contained"
						disabled={editRow.submitting}>
						Delete
					</Button>
				</DialogActions>
			</Dialog>
		</LocalizationProvider>
	);
};

export default DataEntrySectionComponent;
