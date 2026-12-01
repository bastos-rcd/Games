import BuzzerCard from '@/features/buzzer/components/buzzer-card'
import { buzzerStore } from '@/features/buzzer/lib/store'
import { BUZZER_COLORS } from '@/features/buzzer/lib/variables'

export default function BuzzerGame() {
	const { win } = buzzerStore()

	return (
		<div className="grid flex-1 grid-cols-1 gap-4">
			{[BUZZER_COLORS.BLUE, BUZZER_COLORS.RED].map((color, index) => (
				<BuzzerCard key={index} color={color} win={win} />
			))}
		</div>
	)
}
