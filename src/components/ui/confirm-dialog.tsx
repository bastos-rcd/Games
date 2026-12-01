import type { ReactNode } from 'react'

import Button from '@/components/ui/button'
import Modal from '@/components/ui/modal'

type ConfirmDialogProps = {
	title: string
	children?: ReactNode
	confirmLabel?: string
	cancelLabel?: string
	variant?: 'dark' | 'danger'
	onConfirm: () => void
	onCancel: () => void
}

export default function ConfirmDialog({
	title,
	children,
	confirmLabel = 'Confirmer',
	cancelLabel = 'Annuler',
	variant = 'danger',
	onConfirm,
	onCancel,
}: ConfirmDialogProps) {
	return (
		<Modal title={title} onClose={onCancel}>
			{children}

			<div className="flex flex-row gap-2">
				<Button className="flex-1" onClick={onCancel}>
					{cancelLabel}
				</Button>

				<Button variant={variant} className="flex-1" onClick={onConfirm}>
					{confirmLabel}
				</Button>
			</div>
		</Modal>
	)
}
