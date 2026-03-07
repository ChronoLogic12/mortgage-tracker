import { useCallback, useEffect, useState } from "react"
import { deriveDifference, type DerivedEntry, type RawEntry } from "./deriveDifference"

async function fetchMortgageData(): Promise<RawEntry[]> {
	const res = await fetch("/api/mortgage-data")
	if (!res.ok) throw new Error("Failed to fetch mortgage data")
	return res.json()
}

async function deleteMortgageEntry(date: string): Promise<RawEntry[]> {
	const res = await fetch("/api/mortgage-data", {
		method: "DELETE",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ date }),
	})
	if (!res.ok) throw new Error("Failed to delete mortgage entry")
	return res.json()
}

async function saveMortgageEntry(entry: RawEntry): Promise<RawEntry[]> {
	const res = await fetch("/api/mortgage-data", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(entry),
	})
	if (!res.ok) throw new Error("Failed to save mortgage entry")
	return res.json()
}

export function useMortgageData() {
	const [entries, setEntries] = useState<DerivedEntry[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	const load = useCallback(async () => {
		setLoading(true)
		setError(null)
		try {
			const raw = await fetchMortgageData()
			setEntries(deriveDifference(raw))
		} catch {
			setError("Could not load mortgage data.")
		} finally {
			setLoading(false)
		}
	}, [])

	useEffect(() => { load() }, [load])

	const saveEntry = useCallback(async (entry: RawEntry) => {
		const updated = await saveMortgageEntry(entry)
		setEntries(deriveDifference(updated))
	}, [])

	const deleteEntry = useCallback(async (date: string) => {
		const updated = await deleteMortgageEntry(date)
		setEntries(deriveDifference(updated))
	}, [])

	return { entries, loading, error, saveEntry, deleteEntry }
}
