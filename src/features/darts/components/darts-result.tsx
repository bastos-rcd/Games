import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import ScoreItem from '@/features/darts/components/score-item'
import { dartsStore } from '@/features/darts/lib/store'

export default function DartsResult() {
	const { reset, classment } = dartsStore()

	return (
		<>
			<div className="no-scrollbar flex flex-1 flex-col gap-2 overflow-y-auto">
				{classment.length === 0 && (
					<span className="text-secondary m-auto">
						Aucun joueur n'a terminé la partie
					</span>
				)}

				{classment.map((player, index) => (
					<div
						key={player.id}
						className="border-border bg-surface flex flex-row items-center gap-2 rounded-2xl border p-2"
					>
						<ScoreItem label={`${index + 1}`} />

						<span className="font-semibold">{player.name}</span>
					</div>
				))}
			</div>

			<Divider />

			<Button variant="dark" onClick={reset}>
				Quitter
			</Button>
		</>
	)
}
