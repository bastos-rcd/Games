import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import Button from '@/components/ui/button'

import ChooserGame from '@/features/chooser/components/chooser-game'
import { chooserStore } from '@/features/chooser/lib/store'
import {
	CHOOSER_DELAY,
	CHOOSER_MIN_TOUCHES,
	CHOOSER_STATUS,
} from '@/features/chooser/lib/variables'

export default function ChooserPage() {
	const navigate = useNavigate()

	const { status, touches, setStatus, choose, reset } = chooserStore()

	const ids = touches.map((t) => t.id).join(',')

	useEffect(() => {
		reset()
	}, [])

	useEffect(() => {
		if (status === CHOOSER_STATUS.RESULT) return

		if (touches.length < CHOOSER_MIN_TOUCHES) {
			setStatus(CHOOSER_STATUS.WAITING)
			return
		}

		setStatus(CHOOSER_STATUS.COUNTDOWN)
		const timeout = setTimeout(choose, CHOOSER_DELAY)

		return () => clearTimeout(timeout)
	}, [ids])

	return (
		<>
			<ChooserGame />

			<Button variant="dark" onClick={() => navigate('/')}>
				Quitter
			</Button>
		</>
	)
}
