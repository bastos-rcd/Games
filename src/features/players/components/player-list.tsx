import PlayerItem from '@/features/players/components/player-item'
import type { Player } from '@/features/players/lib/variables'

type PlayerListProps = {
	players: Player[]
	onRemove: (id: string) => void
}

export default function PlayerList({ players, onRemove }: PlayerListProps) {
	return (
		<>
			<span className="self-end font-semibold">{players.length} joueur(s)</span>

			<div className="no-scrollbar flex-1 overflow-y-auto">
				<div className="grid w-full grid-cols-2 gap-2">
					{players.map((player) => (
						<PlayerItem key={player.id} player={player} onRemove={onRemove} />
					))}
				</div>
			</div>
		</>
	)
}
