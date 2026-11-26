import PlayerItem from '@/features/darts/components/player-item'
import { dartsStore } from '@/features/darts/lib/store'

export default function PlayerList() {
	const { players, removePlayer } = dartsStore()

	return (
		<>
			<span className="self-end font-semibold">{players.length} joueur(s)</span>

			<div className="no-scrollbar flex-1 overflow-y-auto">
				<div className="grid w-full grid-cols-2 gap-2">
					{players.map((player) => (
						<PlayerItem key={player.id} player={player} remove={removePlayer} />
					))}
				</div>
			</div>
		</>
	)
}
