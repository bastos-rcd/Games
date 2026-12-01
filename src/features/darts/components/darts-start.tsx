import QuitButton from '@/components/quit-button'
import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import { dartsStore } from '@/features/darts/lib/store'
import PlayerCreate from '@/features/players/components/player-create'
import PlayerList from '@/features/players/components/player-list'

export default function DartsStart() {
	const { start, players, addPlayer, removePlayer } = dartsStore()

	return (
		<>
			<PlayerCreate players={players} onAdd={addPlayer} />

			<PlayerList players={players} onRemove={removePlayer} />

			<Divider />

			<Button onClick={start} disabled={players.length < 1}>
				Jouer
			</Button>

			<QuitButton />
		</>
	)
}
