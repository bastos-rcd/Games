import { useState } from 'react'

import Button from '@/components/ui/button'
import Modal from '@/components/ui/modal'

import UndercoverSecret from '@/features/undercover/components/undercover-secret'
import type { Member, Words } from '@/features/undercover/lib/variables'

type UndercoverWordDialogProps = {
	member: Member
	words: Words
	onClose: () => void
}

export default function UndercoverWordDialog({
	member,
	words,
	onClose,
}: UndercoverWordDialogProps) {
	const [visible, setVisible] = useState(false)

	if (!visible)
		return (
			<Modal title={`Es-tu ${member.name} ?`} onClose={onClose}>
				<div className="flex flex-row gap-2">
					<Button className="flex-1" onClick={onClose}>
						Non
					</Button>

					<Button
						variant="dark"
						className="flex-1"
						onClick={() => setVisible(true)}
					>
						Oui
					</Button>
				</div>
			</Modal>
		)

	return (
		<Modal title={member.name}>
			<UndercoverSecret member={member} words={words} />

			<Button variant="dark" onClick={onClose}>
				Masquer
			</Button>
		</Modal>
	)
}
