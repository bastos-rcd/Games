import { create } from 'zustand'

import {
	BUZZER_COLORS,
	type BuzzerColor,
} from '@/features/buzzer/lib/variables'

type BuzzerState = {
	winner: BuzzerColor
	win: (winner: BuzzerColor) => void
}

export const buzzerStore = create<BuzzerState>((set) => ({
	winner: BUZZER_COLORS.NONE,
	win: (winner) => set({ winner }),
}))
