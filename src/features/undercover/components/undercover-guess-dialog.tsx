import type { SubmitEvent } from 'react'

import Button from '@/components/ui/button'
import Field from '@/components/ui/field'
import Modal from '@/components/ui/modal'

import type { Member } from '@/features/undercover/lib/variables'

type UndercoverGuessDialogProps = {
	member: Member
	onGuess: (guess: string) => void
}

export default function UndercoverGuessDialog({
	member,
	onGuess,
}: UndercoverGuessDialogProps) {
	const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault()

		const data = new FormData(e.currentTarget)
		onGuess(String(data.get('guess')))
	}

	return (
		<Modal title={`${member.name} était Mister White !`}>
			<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
				<Field
					label="Quel est le mot des civils ?"
					name="guess"
					type="text"
					autoComplete="off"
					autoFocus
				/>

				<Button type="submit" variant="dark">
					Valider
				</Button>
			</form>
		</Modal>
	)
}
