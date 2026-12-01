import { useEffect } from 'react'

import BuzzerGame from '@/features/buzzer/components/buzzer-game'
import BuzzerResult from '@/features/buzzer/components/buzzer-result'
import { buzzerStore } from '@/features/buzzer/lib/store'
import { BUZZER_COLORS } from '@/features/buzzer/lib/variables'

export default function BuzzerPage() {
	const { winner, win } = buzzerStore()

	useEffect(() => {
		win(BUZZER_COLORS.NONE)
	}, [])

	if (winner !== BUZZER_COLORS.NONE) return <BuzzerResult />

	return <BuzzerGame />
}
