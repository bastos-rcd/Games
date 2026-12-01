import QuitButton from '@/components/quit-button'
import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import PlayerCreate from '@/features/players/components/player-create'
import PlayerList from '@/features/players/components/player-list'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { MIN_PLAYERS } from '@/features/werewolf/lib/variables'

export default function WerewolfStart() {
	const { players, addPlayer, removePlayer, toRoles } = werewolfStore()

	const enough = players.length >= MIN_PLAYERS

	return (
		<>
			<PlayerCreate players={players} onAdd={addPlayer} />

			<PlayerList players={players} onRemove={removePlayer} />

			{!enough && (
				<span className="text-secondary text-center text-sm">
					Il faut au moins {MIN_PLAYERS} joueurs
				</span>
			)}

			<Divider />

			<Button onClick={toRoles} disabled={!enough}>
				Suivant
			</Button>

			<QuitButton />
		</>
	)
}
