import type { BadgeVariant } from '@/components/ui/badge'

import type { Player } from '@/features/players/lib/variables'

export const ROLES = {
	CIVIL: 'Civil',
	UNDERCOVER: 'Undercover',
	MISTER: 'Mister White',
} as const
export type Role = (typeof ROLES)[keyof typeof ROLES]

export const ROLE_VARIANTS: Record<Role, BadgeVariant> = {
	[ROLES.CIVIL]: 'info',
	[ROLES.UNDERCOVER]: 'error',
	[ROLES.MISTER]: 'warning',
}

export const WINNER_LABELS: Record<Role, string> = {
	[ROLES.CIVIL]: 'Les civils gagnent',
	[ROLES.UNDERCOVER]: 'Les undercovers gagnent',
	[ROLES.MISTER]: 'Mister White gagne',
}

export const UNDERCOVER_PHASE = {
	START: 'start',
	REVEAL: 'reveal',
	GAME: 'game',
	RESULT: 'result',
} as const
export type UndercoverPhase =
	(typeof UNDERCOVER_PHASE)[keyof typeof UNDERCOVER_PHASE]

export const MIN_PLAYERS = 4

export type Words = {
	civil: string
	undercover: string
}

export type Counts = {
	civils: number
	undercovers: number
	mister: number
}

export type Member = Player & {
	role: Role
	eliminated: number | null
}
