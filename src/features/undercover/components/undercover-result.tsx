import { Trophy } from 'lucide-react'

import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import { undercoverStore } from '@/features/undercover/lib/store'
import {
	ROLE_VARIANTS,
	WINNER_LABELS,
} from '@/features/undercover/lib/variables'

export default function UndercoverResult() {
	const { winner, words, members, start, reset } = undercoverStore()

	if (!winner) return null

	const ranking = [...members].sort(
		(a, b) => Number(b.role === winner) - Number(a.role === winner),
	)

	return (
		<>
			<div className="border-accent bg-accent/10 flex flex-col items-center gap-1 rounded-2xl border p-4 text-center">
				<Trophy className="text-accent" />

				<span className="text-lg font-bold">{WINNER_LABELS[winner]}</span>

				<span className="text-sm">
					Civils : <b>{words.civil}</b> · Undercover : <b>{words.undercover}</b>
				</span>
			</div>

			<div className="no-scrollbar flex flex-1 flex-col gap-2 overflow-y-auto">
				{ranking.map((member) => {
					const won = member.role === winner

					return (
						<div
							key={member.id}
							className={`${won ? 'border-success bg-success/10' : 'border-border bg-surface'} flex flex-row items-center gap-2 rounded-2xl border p-2`}
						>
							<div className="flex min-w-0 flex-1 flex-col gap-1">
								<span className="truncate font-semibold">{member.name}</span>

								<span className="text-secondary text-xs">
									{member.eliminated === null
										? 'Survivant'
										: `Éliminé au vote ${member.eliminated}`}
								</span>
							</div>

							<Badge variant={ROLE_VARIANTS[member.role]}>{member.role}</Badge>

							{won && <Trophy size={16} className="text-success" />}
						</div>
					)
				})}
			</div>

			<Divider />

			<Button onClick={start}>Rejouer</Button>

			<Button variant="dark" onClick={reset}>
				Quitter
			</Button>
		</>
	)
}
