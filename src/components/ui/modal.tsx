import type { ReactNode } from 'react'

type ModalProps = {
	title: string
	children: ReactNode
	onClose?: () => void
}

export default function Modal({ title, children, onClose }: ModalProps) {
	return (
		<div
			className="bg-primary/50 fixed inset-0 z-50 flex items-center justify-center p-4"
			onClick={onClose}
		>
			<div
				role="dialog"
				aria-modal="true"
				className="border-border bg-surface flex w-full flex-col gap-4 rounded-2xl border p-4"
				onClick={(e) => e.stopPropagation()}
			>
				<span className="text-center text-lg font-semibold">{title}</span>

				{children}
			</div>
		</div>
	)
}
