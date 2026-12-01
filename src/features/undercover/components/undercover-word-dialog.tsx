import { useState } from 'react'

import Button from '@/components/ui/button'
import ConfirmDialog from '@/components/ui/confirm-dialog'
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
			<ConfirmDialog
				title={`Es-tu ${member.name} ?`}
				cancelLabel="Non"
				confirmLabel="Oui"
				variant="dark"
				onConfirm={() => setVisible(true)}
				onCancel={onClose}
			/>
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
