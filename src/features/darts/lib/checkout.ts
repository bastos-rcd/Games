interface Segment {
	label: string
	segment: number
}

const LABELS = new Map<number, Segment>()

function add(label: string, value: number, segment: number): void {
	const cur = LABELS.get(value)
	if (!cur || segment > cur.segment) LABELS.set(value, { label, segment })
}

for (let i = 1; i <= 20; i++) {
	add(`${i}`, i, i)
	add(`D${i}`, i * 2, i)
	add(`T${i}`, i * 3, i)
}
add('25', 25, 25)
add('D25', 50, 25)

const VALUES: number[] = [...LABELS.keys()].sort((a, b) => b - a)

export function suggest(dartsLeft: number, score: number): string[] {
	dartsLeft = Math.min(dartsLeft, 3)
	if (!Number.isInteger(score) || score <= 0 || dartsLeft <= 0) return []

	const search = (left: number, rem: number, max: number): number[] | null => {
		if (left === 0) return rem === 0 ? [] : null
		for (const v of VALUES) {
			if (v > max || v > rem) continue
			if (rem > left * v) break
			const sub = search(left - 1, rem - v, v)
			if (sub) return [v, ...sub]
		}
		return null
	}

	for (let n = 1; n <= dartsLeft; n++) {
		const found = search(n, score, Infinity)
		if (found) return found.map((v) => LABELS.get(v)!.label)
	}
	return []
}
