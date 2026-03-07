import type { DerivedEntry } from "../deriveDifference"
import type { RawEntry } from "../deriveDifference"

export type DataEntrySectionProps = {
	entries: DerivedEntry[]
	onSave: (entry: RawEntry) => Promise<void>
	onDelete: (date: string) => Promise<void>
}
