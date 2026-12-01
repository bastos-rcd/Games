import { Minus, Plus } from 'lucide-react'

import Button from '@/components/ui/button'

type CounterProps = {
	value: number
	onChange: (value: number) => void
	min?: number
	max?: number
}

export default function Counter({
	value,
	onChange,
	min = 0,
	max = Infinity,
}: CounterProps) {
	return (
		<div className="flex flex-row items-center gap-2">
			<Button disabled={value <= min} onClick={() => onChange(value - 1)}>
				<Minus size={16} />
			</Button>

			<span className="w-8 text-center font-semibold">{value}</span>

			<Button disabled={value >= max} onClick={() => onChange(value + 1)}>
				<Plus size={16} />
			</Button>
		</div>
	)
}
