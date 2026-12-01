import { getWord } from '@/features/undercover/lib/game'
import type { Member, Words } from '@/features/undercover/lib/variables'

type UndercoverSecretProps = {
	member: Member
	words: Words
}

export default function UndercoverSecret({
	member,
	words,
}: UndercoverSecretProps) {
	const word = getWord(member.role, words)

	if (word === null)
		return (
			<div className="flex flex-col items-center gap-1 text-center">
				<span className="text-xl font-bold">Tu es Mister White</span>

				<span className="text-secondary text-sm">
					Tu n'as pas de mot, écoute bien les autres !
				</span>
			</div>
		)

	return (
		<div className="flex flex-col items-center gap-1 text-center">
			<span className="text-secondary text-sm">Ton mot est</span>

			<span className="text-accent text-3xl font-bold break-all">{word}</span>
		</div>
	)
}
