import { Link } from 'react-router-dom'

import type { GameLink } from '@/features/games/lib/variables'

type GameCardProps = {
	game: GameLink
}

export default function GameCard({ game }: GameCardProps) {
	return (
		<Link
			to={`/${game.name}`}
			className="border-border bg-surface flex flex-col gap-2 rounded-2xl border p-2"
		>
			<img className="rounded-t-xl" src={`/games/${game.name}.webp`} />

			<span className="text-center font-semibold uppercase">{game.label}</span>
		</Link>
	)
}
