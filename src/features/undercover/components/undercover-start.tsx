import QuitButton from '@/components/quit-button'
import Button from '@/components/ui/button'
import Counter from '@/components/ui/counter'
import Divider from '@/components/ui/divider'

import PlayerCreate from '@/features/players/components/player-create'
import PlayerList from '@/features/players/components/player-list'
import {
	canHaveMister,
	getCounts,
	getMaxUndercovers,
} from '@/features/undercover/lib/game'
import { undercoverStore } from '@/features/undercover/lib/store'
import { MIN_PLAYERS } from '@/features/undercover/lib/variables'

export default function UndercoverStart() {
	const {
		start,
		players,
		addPlayer,
		removePlayer,
		undercovers,
		setUndercovers,
		mister,
		setMister,
	} = undercoverStore()

	const counts = getCounts(players.length, undercovers, mister)
	const enough = players.length >= MIN_PLAYERS

	return (
		<>
			<PlayerCreate players={players} onAdd={addPlayer} />

			<PlayerList players={players} onRemove={removePlayer} />

			<Divider />

			<div className="flex flex-row items-center justify-between gap-4">
				<span className="font-semibold">Undercover</span>

				<Counter
					value={counts.undercovers}
					onChange={setUndercovers}
					min={1}
					max={getMaxUndercovers(players.length, counts.mister)}
				/>
			</div>

			<div className="flex flex-row items-center justify-between gap-4">
				<span className="font-semibold">Mister White</span>

				<Counter
					value={counts.mister}
					onChange={setMister}
					min={0}
					max={canHaveMister(players.length) ? 1 : 0}
				/>
			</div>

			<span className="text-secondary text-center text-sm">
				{enough
					? `${counts.civils} civil(s) · ${counts.undercovers} undercover(s) · ${counts.mister} Mister White`
					: `Il faut au moins ${MIN_PLAYERS} joueurs`}
			</span>

			<Divider />

			<Button onClick={start} disabled={!enough}>
				Jouer
			</Button>

			<QuitButton />
		</>
	)
}
