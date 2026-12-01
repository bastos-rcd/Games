import { useEffect, useRef, useState } from 'react'

import ScoreItem from '@/features/darts/components/score-item'
import { dartsStore } from '@/features/darts/lib/store'
import type { Dart, Score } from '@/features/darts/lib/variables'
import type { Player } from '@/features/players/lib/variables'

type ScoreListProps = {
	current?: Player
}

export default function ScoreList({ current }: ScoreListProps) {
	const { players, darts } = dartsStore()

	const [scores, setScores] = useState<Score[]>()

	const containerRef = useRef<HTMLDivElement>(null)
	const itemRefs = useRef<Record<string, HTMLDivElement | null>>({})

	useEffect(() => {
		const scores: Score[] = []

		players.forEach((player) => {
			const thrown = darts.filter((d) => d.player.id === player.id)
			let last: Dart[] = []

			if (thrown.length % 3 == 1) {
				last = [thrown[thrown.length - 1]]
			} else if (thrown.length % 3 == 2) {
				last = [thrown[thrown.length - 1], thrown[thrown.length - 2]]
			} else if (thrown.length % 3 == 0 && thrown.length > 0) {
				last = [
					thrown[thrown.length - 1],
					thrown[thrown.length - 2],
					thrown[thrown.length - 3],
				]
			} else {
				last = []
			}

			const value =
				301 -
				thrown.reduce((a, b) => {
					return a + b.score
				}, 0)

			scores.push({ player, score: value, darts: last })
		})

		setScores(scores)
	}, [darts])

	useEffect(() => {
		if (!current) return

		const node = itemRefs.current[current.id]
		if (!node) return

		node.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
	}, [current])

	return (
		<div
			ref={containerRef}
			className="no-scrollbar flex flex-1 flex-col gap-2 overflow-y-auto"
		>
			{scores?.map((score) => {
				const isCurrent = score.player.id === current?.id

				return (
					<div
						key={score.player.id}
						ref={(node) => {
							itemRefs.current[score.player.id] = node
						}}
						className={`border-border flex flex-row items-center justify-between gap-2 rounded-2xl border ${
							isCurrent ? 'bg-accent/50' : 'bg-surface'
						} p-2`}
					>
						<span className="font-semibold">
							{score.player.name} : {score.score}
						</span>

						<div className="flex flex-row justify-center gap-2">
							{score.darts.length > 2 ? (
								<ScoreItem label={score.darts[2].label} />
							) : (
								<ScoreItem />
							)}
							{score.darts.length > 1 ? (
								<ScoreItem label={score.darts[1].label} />
							) : (
								<ScoreItem />
							)}
							{score.darts.length > 0 ? (
								<ScoreItem label={score.darts[0].label} />
							) : (
								<ScoreItem />
							)}
						</div>
					</div>
				)
			})}
		</div>
	)
}
