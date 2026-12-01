import { create } from 'zustand'

import { pickRandom } from '@/lib/random'

import {
	CHOOSER_STATUS,
	type ChooserStatus,
	type Touch,
} from '@/features/chooser/lib/variables'

type ChooserState = {
	status: ChooserStatus
	setStatus: (status: ChooserStatus) => void
	reset: () => void

	touches: Touch[]
	addTouch: (touch: Touch) => void
	moveTouch: (id: number, x: number, y: number) => void
	removeTouch: (id: number) => void

	winner: number | null
	choose: () => void
}

export const chooserStore = create<ChooserState>((set, get) => ({
	status: CHOOSER_STATUS.WAITING,
	setStatus: (status) => set({ status }),
	reset: () =>
		set({ status: CHOOSER_STATUS.WAITING, touches: [], winner: null }),

	touches: [],
	addTouch: (touch) =>
		set((state) => {
			if (state.status === CHOOSER_STATUS.RESULT) return state

			return { touches: [...state.touches, touch] }
		}),
	moveTouch: (id, x, y) =>
		set((state) => ({
			touches: state.touches.map((t) => (t.id === id ? { ...t, x, y } : t)),
		})),
	removeTouch: (id) =>
		set((state) => {
			const touches = state.touches.filter((t) => t.id !== id)

			if (state.status === CHOOSER_STATUS.RESULT && touches.length === 0)
				return { touches, status: CHOOSER_STATUS.WAITING, winner: null }

			return { touches }
		}),

	winner: null,
	choose: () => {
		const { touches } = get()
		if (touches.length === 0) return

		const winner = pickRandom(touches)
		set({ winner: winner.id, status: CHOOSER_STATUS.RESULT })
		navigator.vibrate?.(200)
	},
}))
