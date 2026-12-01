import { useState } from 'react'

import QuitGameButton from '@/components/quit-game-button'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import ConfirmDialog from '@/components/ui/confirm-dialog'
import Divider from '@/components/ui/divider'
import Modal from '@/components/ui/modal'

import { normalize } from '@/lib/normalize'

import PlayerGrid from '@/features/players/components/player-grid'
import UndercoverGuessDialog from '@/features/undercover/components/undercover-guess-dialog'
import UndercoverWordDialog from '@/features/undercover/components/undercover-word-dialog'
import { countRoles, pickWinner } from '@/features/undercover/lib/game'
import { undercoverStore } from '@/features/undercover/lib/store'
import {
	ROLE_VARIANTS,
	ROLES,
	type Member,
} from '@/features/undercover/lib/variables'

type Dialog =
	| { type: 'word'; member: Member }
	| { type: 'vote'; member: Member }
	| { type: 'guess'; member: Member }
	| { type: 'out'; member: Member; wrong: boolean }

export default function UndercoverGame() {
	const { members, words, starter, round, eliminate, finish, reset } =
		undercoverStore()

	const [voting, setVoting] = useState<boolean>(false)
	const [dialog, setDialog] = useState<Dialog>()

	const counts = countRoles(members)
	const first = members.find((m) => m.id === starter)

	const alive = members.filter((m) => m.eliminated === null)

	const handleClick = (member: Member) =>
		setDialog({ type: voting ? 'vote' : 'word', member })

	const handleVote = (member: Member) => {
		eliminate(member.id)
		setVoting(false)

		if (member.role === ROLES.MISTER) setDialog({ type: 'guess', member })
		else setDialog({ type: 'out', member, wrong: false })
	}

	const handleGuess = (member: Member, guess: string) => {
		if (normalize(guess) === normalize(words.civil)) {
			setDialog(undefined)
			finish(ROLES.MISTER)
			return
		}

		setDialog({ type: 'out', member, wrong: true })
	}

	const handleContinue = () => {
		setDialog(undefined)

		const winner = pickWinner(members)
		if (winner) finish(winner)
	}

	return (
		<>
			<div className="flex flex-col items-center gap-1 text-center">
				<span className="text-secondary text-sm">
					{counts.civils + counts.undercovers + counts.mister} joueur(s) ·{' '}
					{counts.undercovers} undercover(s) · {counts.mister} Mister White
				</span>

				{round === 0 && first && (
					<span className="font-semibold">{first.name} commence</span>
				)}
			</div>

			<PlayerGrid
				players={members}
				selected={voting ? alive.map((m) => m.id) : []}
				disabled={(member) => member.eliminated !== null}
				footer={(member) =>
					member.eliminated !== null && (
						<Badge variant={ROLE_VARIANTS[member.role]}>{member.role}</Badge>
					)
				}
				onSelect={handleClick}
			/>

			<Divider />

			<Button onClick={() => setVoting(!voting)}>
				{voting ? 'Annuler le vote' : 'Voter'}
			</Button>

			<QuitGameButton onQuit={reset} />

			{dialog?.type === 'word' && (
				<UndercoverWordDialog
					member={dialog.member}
					words={words}
					onClose={() => setDialog(undefined)}
				/>
			)}

			{dialog?.type === 'vote' && (
				<ConfirmDialog
					title={`Éliminer ${dialog.member.name} ?`}
					confirmLabel="Éliminer"
					onConfirm={() => handleVote(dialog.member)}
					onCancel={() => setDialog(undefined)}
				/>
			)}

			{dialog?.type === 'guess' && (
				<UndercoverGuessDialog
					member={dialog.member}
					onGuess={(guess) => handleGuess(dialog.member, guess)}
				/>
			)}

			{dialog?.type === 'out' && (
				<Modal title={`${dialog.member.name} est éliminé`}>
					<div className="flex flex-col items-center gap-2 text-center">
						{dialog.wrong && (
							<span className="text-error font-semibold">
								Mauvaise réponse !
							</span>
						)}

						<span className="text-secondary">Son rôle était</span>

						<Badge variant={ROLE_VARIANTS[dialog.member.role]}>
							{dialog.member.role}
						</Badge>
					</div>

					<Button variant="dark" onClick={handleContinue}>
						Continuer
					</Button>
				</Modal>
			)}
		</>
	)
}
