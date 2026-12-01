import { X } from 'lucide-react'

import Button from '@/components/ui/button'

import type { Player } from '@/features/players/lib/variables'

type PlayerItemProps = {
	player: Player
	onRemove: (id: string) => void
}

export default function PlayerItem({ player, onRemove }: PlayerItemProps) {
	const handleDelete = () => {
		if (window.confirm(`Supprimer ${player.name} ?`)) onRemove(player.id)
	}

	return (
		<div className="border-border bg-surface flex w-full items-center gap-2 rounded-2xl border p-2">
			<span className="w-full truncate text-left font-semibold">
				{player.name}
			</span>

			<Button
				variant="danger"
				aria-label={`Supprimer ${player.name}`}
				onClick={handleDelete}
			>
				<X size={16} />
			</Button>
		</div>
	)
}
