export function toggleSelection(
	current: string[],
	id: string,
	max: number,
): string[] {
	if (current.includes(id)) return current.filter((i) => i !== id)
	if (max === 1) return [id]

	return current.length < max ? [...current, id] : current
}
