import {
	BUZZER_COLORS,
	type BuzzerColor,
} from '@/features/buzzer/lib/variables'

type BuzzerCardProps = {
	color: BuzzerColor
	win: (color: BuzzerColor) => void
}

export default function BuzzerCard({ color, win }: BuzzerCardProps) {
	return (
		<div
			className={`border-border ${color === BUZZER_COLORS.BLUE ? 'bg-info' : 'bg-error'} touch-none rounded-2xl border p-2 opacity-50`}
			onPointerDown={() => win(color)}
		></div>
	)
}
