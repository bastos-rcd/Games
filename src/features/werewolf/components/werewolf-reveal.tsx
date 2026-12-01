import PlayerReveal from '@/features/players/components/player-reveal'
import WerewolfSecret from '@/features/werewolf/components/werewolf-secret'
import { werewolfStore } from '@/features/werewolf/lib/store'

export default function WerewolfReveal() {
	const { members, turn, next } = werewolfStore()

	const member = members[turn]
	const last = turn === members.length - 1

	return (
		<PlayerReveal
			key={member.id}
			player={member}
			index={turn}
			total={members.length}
			revealLabel="Voir mon rôle"
			nextLabel={last ? 'Commencer la partie' : 'Joueur suivant'}
			onNext={next}
		>
			<WerewolfSecret member={member} />
		</PlayerReveal>
	)
}
