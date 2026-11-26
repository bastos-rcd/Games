import { X } from 'lucide-react'

import Button from '@/components/ui/button'

import type { Player } from '@/features/darts/lib/variables'

type PlayerItemProps = {
	player: Player
	remove: (id: string) => void
}

export default function PlayerItem({ player, remove }: PlayerItemProps) {
	const handleDelete = () => {
		if (window.confirm(`Supprimer ${player.name} ?`)) remove(player.id)
	}

	return (
		<div className="border-border bg-surface flex w-full items-center gap-2 rounded-2xl border p-2">
			<span className="w-full text-left font-semibold">{player.name}</span>

			<Button variant="danger" onClick={handleDelete}>
				<X size={16} />
			</Button>
		</div>
	)
}
