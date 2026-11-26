import { useNavigate } from 'react-router-dom'

import Button from '@/components/ui/button'

import { buzzerStore } from '@/features/buzzer/lib/store'
import { BUZZER_COLORS } from '@/features/buzzer/lib/variables'

export default function BuzzerResult() {
	const navigate = useNavigate()

	const { winner, win } = buzzerStore()

	return (
		<div
			className={`border-border ${winner === BUZZER_COLORS.BLUE ? 'bg-info/50' : 'bg-error/50'} flex flex-1 flex-col items-center justify-center gap-2 rounded-2xl border p-2`}
		>
			<Button onClick={() => win(BUZZER_COLORS.NONE)}>Rejouer</Button>
			<Button variant="dark" onClick={() => navigate('/')}>
				Quitter
			</Button>
		</div>
	)
}
