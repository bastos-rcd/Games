import { create } from 'zustand'

import type { Player } from '@/features/players/lib/variables'
import {
	getCounts,
	pickRoles,
	pickStarter,
} from '@/features/undercover/lib/game'
import {
	UNDERCOVER_PHASE,
	type Member,
	type Role,
	type UndercoverPhase,
	type Words,
} from '@/features/undercover/lib/variables'
import { pickWords } from '@/features/undercover/lib/words'

type UndercoverState = {
	phase: UndercoverPhase
	start: () => void
	next: () => void
	finish: (winner: Role) => void
	reset: () => void

	players: Player[]
	addPlayer: (player: Player) => void
	removePlayer: (id: string) => void

	undercovers: number
	setUndercovers: (value: number) => void
	mister: number
	setMister: (value: number) => void

	words: Words
	members: Member[]
	starter: string | null
	turn: number
	round: number
	eliminate: (id: string) => void

	winner: Role | null
}

const deal = (
	players: Player[],
	undercovers: number,
	mister: number,
): Partial<UndercoverState> => {
	const roles = pickRoles(getCounts(players.length, undercovers, mister))

	const members: Member[] = players.map((player, index) => ({
		...player,
		role: roles[index],
		eliminated: null,
	}))

	return {
		phase: UNDERCOVER_PHASE.REVEAL,
		words: pickWords(),
		members,
		starter: pickStarter(members),
		turn: 0,
		round: 0,
		winner: null,
	}
}

export const undercoverStore = create<UndercoverState>((set) => ({
	phase: UNDERCOVER_PHASE.START,
	start: () =>
		set((state) => deal(state.players, state.undercovers, state.mister)),
	next: () =>
		set((state) =>
			state.turn + 1 >= state.members.length
				? { phase: UNDERCOVER_PHASE.GAME }
				: { turn: state.turn + 1 },
		),
	finish: (winner) => set({ phase: UNDERCOVER_PHASE.RESULT, winner }),
	reset: () =>
		set({
			phase: UNDERCOVER_PHASE.START,
			members: [],
			starter: null,
			turn: 0,
			round: 0,
			winner: null,
		}),

	players: [],
	addPlayer: (player) =>
		set((state) => ({ players: [...state.players, player] })),
	removePlayer: (id) =>
		set((state) => ({ players: state.players.filter((p) => p.id !== id) })),

	undercovers: 1,
	setUndercovers: (undercovers) => set({ undercovers }),
	mister: 0,
	setMister: (mister) => set({ mister }),

	words: { civil: '', undercover: '' },
	members: [],
	starter: null,
	turn: 0,
	round: 0,
	eliminate: (id) =>
		set((state) => ({
			round: state.round + 1,
			members: state.members.map((m) =>
				m.id === id ? { ...m, eliminated: state.round + 1 } : m,
			),
		})),

	winner: null,
}))
