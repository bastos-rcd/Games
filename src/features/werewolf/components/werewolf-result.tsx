import { Heart, Trophy } from 'lucide-react'

import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import { describeFate, isWinner } from '@/features/werewolf/lib/game'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { ROLE_VARIANTS, WINNER_LABELS } from '@/features/werewolf/lib/variables'

export default function WerewolfResult() {
	const { winner, members, lovers, start, reset } = werewolfStore()

	if (!winner) return null

	const couple = members
		.filter((m) => lovers.includes(m.id))
		.map((m) => m.name)
		.join(' & ')

	const ranking = [...members].sort(
		(a, b) =>
			Number(isWinner(b, winner, lovers)) - Number(isWinner(a, winner, lovers)),
	)

	return (
		<>
			<div className="border-accent bg-accent/10 flex flex-col items-center gap-1 rounded-2xl border p-4 text-center">
				<Trophy className="text-accent" />

				<span className="text-lg font-bold">{WINNER_LABELS[winner]}</span>

				{couple && <span className="text-sm">Amoureux : {couple}</span>}
			</div>

			<div className="no-scrollbar flex flex-1 flex-col gap-2 overflow-y-auto">
				{ranking.map((member) => {
					const won = isWinner(member, winner, lovers)

					return (
						<div
							key={member.id}
							className={`${won ? 'border-success bg-success/10' : 'border-border bg-surface'} flex flex-row items-center gap-2 rounded-2xl border p-2`}
						>
							<div className="flex min-w-0 flex-1 flex-col gap-1">
								<span className="truncate font-semibold">{member.name}</span>

								<span className="text-secondary text-xs">
									{describeFate(member.fate)}
								</span>
							</div>

							<Badge variant={ROLE_VARIANTS[member.role]}>{member.role}</Badge>

							{lovers.includes(member.id) && (
								<Heart size={16} className="text-error" />
							)}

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
