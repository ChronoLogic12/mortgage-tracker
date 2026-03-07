import { useState } from "react"
import type { Dayjs } from "dayjs"
import type { RawEntry } from "../deriveDifference"

export function useAddEntryForm(onSave: (entry: RawEntry) => Promise<void>) {
	const [month, setMonth] = useState<Dayjs | null>(null)
	const [totalRemaining, setTotalRemaining] = useState<string>("")
	const [submitting, setSubmitting] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const isValid = month !== null && totalRemaining !== "" && !isNaN(Number(totalRemaining))

	const handleSubmit = async () => {
		if (!isValid || !month) return
		setSubmitting(true)
		setError(null)
		try {
			await onSave({
				date: month.startOf("month").format("YYYY-MM-DD"),
				totalRemaining: Number(totalRemaining),
			})
			setMonth(null)
			setTotalRemaining("")
		} catch {
			setError("Failed to save entry. Please try again.")
		} finally {
			setSubmitting(false)
		}
	}

	return { month, setMonth, totalRemaining, setTotalRemaining, submitting, error, isValid, handleSubmit }
}

export function useEditEntryRow(
	onSave: (entry: RawEntry) => Promise<void>,
	onDelete: (date: string) => Promise<void>,
) {
	const [editingDate, setEditingDate] = useState<string | null>(null)
	const [editValue, setEditValue] = useState<string>("")
	const [submitting, setSubmitting] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const startEdit = (date: string, currentValue: number | null) => {
		setEditingDate(date)
		setEditValue(currentValue !== null ? String(currentValue) : "")
		setError(null)
	}

	const cancelEdit = () => {
		setEditingDate(null)
		setEditValue("")
		setError(null)
	}

	const saveEdit = async () => {
		if (!editingDate || editValue === "" || isNaN(Number(editValue))) return
		setSubmitting(true)
		setError(null)
		try {
			await onSave({ date: editingDate, totalRemaining: Number(editValue) })
			setEditingDate(null)
			setEditValue("")
		} catch {
			setError("Failed to save. Please try again.")
		} finally {
			setSubmitting(false)
		}
	}

	const deleteEntry = async (date: string) => {
		setSubmitting(true)
		setError(null)
		try {
			await onDelete(date)
		} catch {
			setError("Failed to delete. Please try again.")
		} finally {
			setSubmitting(false)
		}
	}

	return { editingDate, editValue, setEditValue, submitting, error, startEdit, cancelEdit, saveEdit, deleteEntry }
}
