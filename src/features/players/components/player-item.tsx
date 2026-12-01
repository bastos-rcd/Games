import { X } from 'lucide-react'
import { useState } from 'react'

import Button from '@/components/ui/button'
import ConfirmDialog from '@/components/ui/confirm-dialog'

import type { Player } from '@/features/players/lib/variables'

type PlayerItemProps = {
	player: Player
	onRemove: (id: string) => void
}

export default function PlayerItem({ player, onRemove }: PlayerItemProps) {
	const [confirming, setConfirming] = useState<boolean>(false)

	return (
		<>
			<div className="border-border bg-surface flex w-full items-center gap-2 rounded-2xl border p-2">
				<span className="w-full truncate text-left font-semibold">
					{player.name}
				</span>

				<Button
					variant="danger"
					aria-label={`Supprimer ${player.name}`}
					onClick={() => setConfirming(true)}
				>
					<X size={16} />
				</Button>
			</div>

			{confirming && (
				<ConfirmDialog
					title={`Supprimer ${player.name} ?`}
					confirmLabel="Supprimer"
					onConfirm={() => onRemove(player.id)}
					onCancel={() => setConfirming(false)}
				/>
			)}
		</>
	)
}
