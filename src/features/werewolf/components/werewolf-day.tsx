import { useState } from 'react'

import QuitGameButton from '@/components/quit-game-button'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import ConfirmDialog from '@/components/ui/confirm-dialog'
import Divider from '@/components/ui/divider'
import Modal from '@/components/ui/modal'

import WerewolfGrid from '@/features/werewolf/components/werewolf-grid'
import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { getPartner } from '@/features/werewolf/lib/game'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { ROLE_VARIANTS, type Member } from '@/features/werewolf/lib/variables'

type Dialog =
	{ type: 'vote'; member: Member } | { type: 'info'; member: Member }

export default function WerewolfDay() {
	const { night, members, lovers, vote, reset } = werewolfStore()

	const [voting, setVoting] = useState<boolean>(false)
	const [dialog, setDialog] = useState<Dialog>()

	const alive = members.filter((m) => m.fate === null).length
	const partner = dialog && getPartner(dialog.member, members, lovers)

	const handleVote = (member: Member) => {
		setDialog(undefined)
		setVoting(false)
		vote(member.id)
	}

	return (
		<>
			<WerewolfNarration
				title={`Jour ${night} · ${alive} joueur(s) en vie`}
				text={
					voting
						? 'Touche le joueur désigné par le village.'
						: 'Débattez puis votez. Touche un joueur pour consulter son rôle.'
				}
			/>

			<WerewolfGrid
				onSelect={(member) =>
					setDialog({ type: voting ? 'vote' : 'info', member })
				}
			/>

			<Divider />

			<Button onClick={() => setVoting(!voting)}>
				{voting ? 'Annuler le vote' : 'Voter'}
			</Button>

			<QuitGameButton onQuit={reset} />

			{dialog?.type === 'vote' && (
				<ConfirmDialog
					title={`Éliminer ${dialog.member.name} ?`}
					confirmLabel="Éliminer"
					onConfirm={() => handleVote(dialog.member)}
					onCancel={() => setDialog(undefined)}
				/>
			)}

			{dialog?.type === 'info' && (
				<Modal title={dialog.member.name} onClose={() => setDialog(undefined)}>
					<div className="flex flex-col items-center gap-2 text-center">
						<span className="text-secondary">Son rôle est</span>

						<Badge variant={ROLE_VARIANTS[dialog.member.role]}>
							{dialog.member.role}
						</Badge>

						{partner && (
							<span className="text-secondary text-sm">
								Amoureux de {partner.name}
							</span>
						)}
					</div>

					<Button variant="dark" onClick={() => setDialog(undefined)}>
						Fermer
					</Button>
				</Modal>
			)}
		</>
	)
}
