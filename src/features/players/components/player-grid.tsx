import type { ReactNode } from 'react'

import type { Player } from '@/features/players/lib/variables'

type PlayerGridProps<T extends Player> = {
	players: T[]
	selected?: string[]
	disabled?: (player: T) => boolean
	footer?: (player: T) => ReactNode
	onSelect?: (player: T) => void
}

export default function PlayerGrid<T extends Player>({
	players,
	selected = [],
	disabled,
	footer,
	onSelect,
}: PlayerGridProps<T>) {
	return (
		<div className="no-scrollbar flex-1 overflow-y-auto">
			<div className="grid grid-cols-2 gap-2">
				{players.map((player) => {
					const off = disabled?.(player) ?? false
					const on = selected.includes(player.id)

					let style = 'border-border bg-surface'
					if (off) style = 'border-border bg-surface opacity-50'
					else if (on) style = 'border-accent bg-accent/10'

					return (
						<button
							key={player.id}
							type="button"
							disabled={off}
							onClick={() => onSelect?.(player)}
							className={`${style} flex h-20 flex-col items-center justify-center gap-1 rounded-2xl border p-2 text-center transition-transform active:scale-95`}
						>
							<span className="max-w-full truncate font-semibold">
								{player.name}
							</span>

							{footer?.(player)}
						</button>
					)
				})}
			</div>
		</div>
	)
}
