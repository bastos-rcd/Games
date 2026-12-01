import { useState } from 'react'

import Button from '@/components/ui/button'
import ConfirmDialog from '@/components/ui/confirm-dialog'

type QuitGameButtonProps = {
	onQuit: () => void
}

export default function QuitGameButton({ onQuit }: QuitGameButtonProps) {
	const [open, setOpen] = useState<boolean>(false)

	return (
		<>
			<Button variant="dark" onClick={() => setOpen(true)}>
				Quitter
			</Button>

			{open && (
				<ConfirmDialog
					title="Abandonner la partie ?"
					confirmLabel="Quitter"
					onConfirm={onQuit}
					onCancel={() => setOpen(false)}
				/>
			)}
		</>
	)
}
