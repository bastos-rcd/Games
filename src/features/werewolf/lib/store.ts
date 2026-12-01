import { create } from 'zustand'

import type { Player } from '@/features/players/lib/variables'
import {
	applyDeaths,
	getCounts,
	isStepActive,
	pickRoles,
	pickWinner,
} from '@/features/werewolf/lib/game'
import {
	DEATH_CAUSE,
	MOMENT,
	REPORT_SOURCE,
	ROLES,
	STEP_ORDER,
	WEREWOLF_PHASE,
	WEREWOLF_STEP,
	type Camp,
	type Death,
	type Member,
	type OptionRole,
	type Options,
	type Potions,
	type ReportSource,
	type WerewolfPhase,
	type WerewolfStep,
} from '@/features/werewolf/lib/variables'

type WerewolfState = {
	phase: WerewolfPhase
	toRoles: () => void
	toPlayers: () => void
	start: () => void
	next: () => void
	reset: () => void

	players: Player[]
	addPlayer: (player: Player) => void
	removePlayer: (id: string) => void

	options: Options
	setOption: (role: OptionRole, value: number) => void

	members: Member[]
	turn: number

	night: number
	step: WerewolfStep
	nextStep: () => void

	lovers: string[]
	setLovers: (ids: string[]) => void

	victim: string | null
	setVictim: (id: string) => void

	potions: Potions
	poisoned: string | null
	brew: (save: boolean, poison: string | null) => void

	deaths: Death[]
	source: ReportSource
	resume: typeof WEREWOLF_PHASE.DAY | typeof WEREWOLF_PHASE.NIGHT
	hunter: boolean
	vote: (id: string) => void
	shoot: (id: string) => void
	proceed: () => void

	winner: Camp | null
}

type Game = Pick<
	WerewolfState,
	| 'members'
	| 'turn'
	| 'night'
	| 'step'
	| 'lovers'
	| 'victim'
	| 'potions'
	| 'poisoned'
	| 'deaths'
	| 'source'
	| 'resume'
	| 'hunter'
	| 'winner'
>

const initialGame = (): Game => ({
	members: [],
	turn: 0,
	night: 1,
	step: WEREWOLF_STEP.SLEEP,
	lovers: [],
	victim: null,
	potions: { life: true, death: true },
	poisoned: null,
	deaths: [],
	source: REPORT_SOURCE.NIGHT,
	resume: WEREWOLF_PHASE.DAY,
	hunter: false,
	winner: null,
})

const deal = (players: Player[], options: Options): Game => {
	const roles = pickRoles(getCounts(players.length, options))

	return {
		...initialGame(),
		members: players.map((player, index) => ({
			...player,
			role: roles[index],
			fate: null,
		})),
	}
}

export const werewolfStore = create<WerewolfState>((set) => ({
	phase: WEREWOLF_PHASE.START,
	toRoles: () => set({ phase: WEREWOLF_PHASE.ROLES }),
	toPlayers: () => set({ phase: WEREWOLF_PHASE.START }),
	start: () =>
		set((state) => ({
			...deal(state.players, state.options),
			phase: WEREWOLF_PHASE.REVEAL,
		})),
	next: () =>
		set((state) =>
			state.turn + 1 >= state.members.length
				? { phase: WEREWOLF_PHASE.NIGHT }
				: { turn: state.turn + 1 },
		),
	reset: () => set({ ...initialGame(), phase: WEREWOLF_PHASE.START }),

	players: [],
	addPlayer: (player) =>
		set((state) => ({ players: [...state.players, player] })),
	removePlayer: (id) =>
		set((state) => ({ players: state.players.filter((p) => p.id !== id) })),

	options: {
		[ROLES.WEREWOLF]: 1,
		[ROLES.WITCH]: 1,
		[ROLES.CLAIRVOYANT]: 0,
		[ROLES.CUPID]: 0,
		[ROLES.HUNTER]: 0,
	},
	setOption: (role, value) =>
		set((state) => ({ options: { ...state.options, [role]: value } })),

	...initialGame(),

	nextStep: () =>
		set((state) => {
			const following = STEP_ORDER.slice(
				STEP_ORDER.indexOf(state.step) + 1,
			).find((step) => isStepActive(step, state))

			if (following) return { step: following }

			const kills: Death[] = []
			if (state.victim)
				kills.push({ id: state.victim, cause: DEATH_CAUSE.WEREWOLF })
			if (state.poisoned)
				kills.push({ id: state.poisoned, cause: DEATH_CAUSE.POISON })

			const { members, deaths, hunter } = applyDeaths(
				state.members,
				state.lovers,
				kills,
				{ moment: MOMENT.NIGHT, number: state.night },
			)

			return {
				phase: WEREWOLF_PHASE.REPORT,
				members,
				deaths,
				hunter,
				source: REPORT_SOURCE.NIGHT,
				resume: WEREWOLF_PHASE.DAY,
				victim: null,
				poisoned: null,
			}
		}),

	setLovers: (ids) => set({ lovers: ids }),

	setVictim: (id) => set({ victim: id }),

	brew: (save, poison) =>
		set((state) => ({
			victim: save ? null : state.victim,
			poisoned: poison,
			potions: {
				life: state.potions.life && !save,
				death: state.potions.death && !poison,
			},
		})),

	vote: (id) =>
		set((state) => {
			const { members, deaths, hunter } = applyDeaths(
				state.members,
				state.lovers,
				[{ id, cause: DEATH_CAUSE.VOTE }],
				{ moment: MOMENT.DAY, number: state.night },
			)

			return {
				phase: WEREWOLF_PHASE.REPORT,
				members,
				deaths,
				hunter,
				source: REPORT_SOURCE.VOTE,
				resume: WEREWOLF_PHASE.NIGHT,
			}
		}),

	shoot: (id) =>
		set((state) => {
			const { members, deaths } = applyDeaths(
				state.members,
				state.lovers,
				[{ id, cause: DEATH_CAUSE.HUNTER }],
				{ moment: MOMENT.DAY, number: state.night },
			)

			return {
				phase: WEREWOLF_PHASE.REPORT,
				members,
				deaths,
				hunter: false,
				source: REPORT_SOURCE.HUNTER,
			}
		}),

	proceed: () =>
		set((state) => {
			if (state.hunter) return { phase: WEREWOLF_PHASE.HUNTER }

			const winner = pickWinner(state.members, state.lovers)
			if (winner) return { phase: WEREWOLF_PHASE.RESULT, winner }

			if (state.resume === WEREWOLF_PHASE.DAY)
				return { phase: WEREWOLF_PHASE.DAY }

			return {
				phase: WEREWOLF_PHASE.NIGHT,
				night: state.night + 1,
				step: WEREWOLF_STEP.SLEEP,
			}
		}),
}))
