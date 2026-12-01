import PlayerReveal from '@/features/players/components/player-reveal'
import UndercoverSecret from '@/features/undercover/components/undercover-secret'
import { undercoverStore } from '@/features/undercover/lib/store'

export default function UndercoverReveal() {
	const { members, words, turn, next } = undercoverStore()

	const member = members[turn]
	const last = turn === members.length - 1

	return (
		<PlayerReveal
			key={member.id}
			player={member}
			index={turn}
			total={members.length}
			revealLabel="Voir mon mot"
			nextLabel={last ? 'Commencer la partie' : 'Joueur suivant'}
			onNext={next}
		>
			<UndercoverSecret member={member} words={words} />
		</PlayerReveal>
	)
}
