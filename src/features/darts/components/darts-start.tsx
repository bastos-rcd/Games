import { useNavigate } from 'react-router-dom'

import Divider from '@/components/ui/divider'
import Button from '@/components/ui/button'

import PlayerCreate from '@/features/darts/components/player-create'
import PlayerList from '@/features/darts/components/player-list'
import { dartsStore } from '@/features/darts/lib/store'

export default function DartsStart() {
	const navigate = useNavigate()

	const { start, players } = dartsStore()

	return (
		<>
			<PlayerCreate />

			<PlayerList />

			<Divider />

			<Button onClick={start} disabled={players.length < 1}>
				Jouer
			</Button>

			<Button variant="dark" onClick={() => navigate('/')}>
				Quitter
			</Button>
		</>
	)
}
