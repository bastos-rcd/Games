import { chooserStore } from '@/features/chooser/lib/store'
import { CHOOSER_STATUS, type Touch } from '@/features/chooser/lib/variables'

type ChooserTouchProps = {
	touch: Touch
}

export default function ChooserItem({ touch }: ChooserTouchProps) {
	const { status, winner } = chooserStore()

	const isResult = status === CHOOSER_STATUS.RESULT
	const isWinner = winner === touch.id

	let state = ''
	if (status === CHOOSER_STATUS.COUNTDOWN) state = 'animate-pulse'
	if (isResult) state = isWinner ? 'scale-150' : 'scale-50 opacity-20'

	return (
		<div
			className={`bg-accent/75 border-surface pointer-events-none absolute size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 transition-transform duration-300 ${state}`}
			style={{ left: touch.x, top: touch.y }}
		/>
	)
}
