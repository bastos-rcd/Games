import { useRef, type PointerEvent } from 'react'

import ChooserItem from '@/features/chooser/components/chooser-item'
import { chooserStore } from '@/features/chooser/lib/store'

export default function ChooserGame() {
	const ref = useRef<HTMLDivElement>(null)

	const { touches, addTouch, moveTouch, removeTouch } = chooserStore()

	const position = (e: PointerEvent) => {
		const rect = ref.current!.getBoundingClientRect()
		return { x: e.clientX - rect.left, y: e.clientY - rect.top }
	}

	return (
		<div
			ref={ref}
			className="border-border bg-surface relative flex-1 touch-none overflow-hidden rounded-2xl border p-2"
			onPointerDown={(e) => addTouch({ id: e.pointerId, ...position(e) })}
			onPointerMove={(e) => {
				const { x, y } = position(e)
				moveTouch(e.pointerId, x, y)
			}}
			onPointerUp={(e) => removeTouch(e.pointerId)}
			onPointerCancel={(e) => removeTouch(e.pointerId)}
			onContextMenu={(e) => e.preventDefault()}
		>
			{touches.map((touch) => (
				<ChooserItem key={touch.id} touch={touch} />
			))}
		</div>
	)
}
