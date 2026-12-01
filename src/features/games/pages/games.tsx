import GameCard from '@/features/games/components/game-card'
import { GAMES } from '@/features/games/lib/variables'

export default function GamesPage() {
	return (
		<div className="no-scrollbar grid grid-cols-2 gap-4 overflow-y-auto">
			{GAMES.map((game, index) => (
				<GameCard key={index} game={game} />
			))}
		</div>
	)
}
