import { useMemo } from 'react'

import Divider from '@/components/ui/divider'

import ScoreItem from '@/features/darts/components/score-item'
import { suggest } from '@/features/darts/lib/checkout'
import { dartsStore } from '@/features/darts/lib/store'
import type { Player } from '@/features/players/lib/variables'

type DartsCheckoutProps = {
	player: Player
}

export default function DartsCheckout({ player }: DartsCheckoutProps) {
	const { darts } = dartsStore()

	const suggestions = useMemo(() => {
		const thrown = darts.filter((d) => d.player.id === player.id)
		const remaining = 301 - thrown.reduce((a, b) => a + b.score, 0)
		const dartsLeft = 3 - (thrown.length % 3)

		return suggest(dartsLeft, remaining)
	}, [darts, player])

	if (suggestions.length === 0) return null

	return (
		<>
			<div className="flex flex-row items-center justify-center gap-2">
				{suggestions.map((suggestion, index) => (
					<ScoreItem key={index} label={suggestion} />
				))}
			</div>

			<Divider />
		</>
	)
}
