import { create } from 'zustand'

import type { Dart } from '@/features/darts/lib/variables'
import type { Player } from '@/features/players/lib/variables'

type DartsState = {
	status: boolean
	start: () => void
	stop: () => void
	reset: () => void

	players: Player[]
	addPlayer: (player: Player) => void
	removePlayer: (id: string) => void

	darts: Dart[]
	addDart: (dart: Dart) => void
	removeDart: (id: string) => void

	classment: Player[]
	addClassment: (player: Player) => void
	removeClassment: (id: string) => void
}

export const dartsStore = create<DartsState>((set) => ({
	status: false,
	start: () => set(() => ({ status: true })),
	stop: () => set(() => ({ status: false })),
	reset: () => set(() => ({ status: false, darts: [], classment: [] })),

	players: [],
	addPlayer: (player: Player) =>
		set((state) => ({
			players: [...state.players, player],
		})),
	removePlayer: (id: string) =>
		set((state) => ({
			players: state.players.filter((p) => p.id !== id),
		})),

	darts: [],
	addDart: (dart: Dart) =>
		set((state) => ({
			darts: [...state.darts, dart],
		})),
	removeDart: (id: string) =>
		set((state) => ({
			darts: state.darts.filter((d) => d.id !== id),
		})),

	classment: [],
	addClassment: (player: Player) =>
		set((state) => ({
			classment: [...state.classment, player],
		})),
	removeClassment: (id: string) =>
		set((state) => ({
			classment: state.classment.filter((p) => p.id !== id),
		})),
}))
