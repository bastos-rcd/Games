import { useState, type ReactNode } from 'react'

import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import type { Player } from '@/features/players/lib/variables'

type PlayerRevealProps = {
	player: Player
	children: ReactNode
	onNext: () => void
	index?: number
	total?: number
	revealLabel?: string
	nextLabel?: string
}

// Écran "passe le téléphone" : le secret reste caché jusqu'à ce que le
// joueur appuie. Utiliser `key={player.id}` pour réinitialiser l'état.
export default function PlayerReveal({
	player,
	children,
	onNext,
	index,
	total,
	revealLabel = 'Révéler',
	nextLabel = 'Joueur suivant',
}: PlayerRevealProps) {
	const [visible, setVisible] = useState(false)

	return (
		<>
			<div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
				{index !== undefined && total !== undefined && (
					<span className="text-secondary text-sm font-medium">
						{index + 1} / {total}
					</span>
				)}

				{!visible && (
					<span className="text-secondary">Passe le téléphone à</span>
				)}

				<span className="text-3xl font-bold break-all">{player.name}</span>

				{visible && (
					<div className="border-border bg-surface w-full rounded-2xl border p-4">
						{children}
					</div>
				)}
			</div>

			<Divider />

			{visible ? (
				<Button variant="dark" onClick={onNext}>
					{nextLabel}
				</Button>
			) : (
				<Button onClick={() => setVisible(true)}>{revealLabel}</Button>
			)}
		</>
	)
}
