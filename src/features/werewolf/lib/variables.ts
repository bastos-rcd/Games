import type { BadgeVariant } from '@/components/ui/badge'

import type { Player } from '@/features/players/lib/variables'

export const ROLES = {
	CIVIL: 'Villageois',
	WEREWOLF: 'Loup-Garou',
	WITCH: 'Sorcière',
	CLAIRVOYANT: 'Voyante',
	CUPID: 'Cupidon',
	HUNTER: 'Chasseur',
} as const
export type Role = (typeof ROLES)[keyof typeof ROLES]
export type OptionRole = Exclude<Role, typeof ROLES.CIVIL>

export const ROLE_VARIANTS: Record<Role, BadgeVariant> = {
	[ROLES.CIVIL]: 'info',
	[ROLES.WEREWOLF]: 'error',
	[ROLES.WITCH]: 'accent',
	[ROLES.CLAIRVOYANT]: 'success',
	[ROLES.CUPID]: 'warning',
	[ROLES.HUNTER]: 'neutral',
}

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
	[ROLES.CIVIL]:
		"Tu n'as aucun pouvoir. Observe, débats et aide le village à démasquer les loups-garous.",
	[ROLES.WEREWOLF]:
		'Chaque nuit, tu te réveilles avec la meute pour dévorer un villageois. Reste discret le jour.',
	[ROLES.WITCH]:
		'Tu possèdes une potion de vie et une potion de mort, utilisables une seule fois chacune.',
	[ROLES.CLAIRVOYANT]:
		'Chaque nuit, tu découvres le rôle du joueur de ton choix.',
	[ROLES.CUPID]:
		"La première nuit, tu désignes deux amoureux. Si l'un meurt, l'autre meurt de chagrin.",
	[ROLES.HUNTER]:
		'Si tu meurs, tu emportes immédiatement un joueur de ton choix avec toi.',
}

export const CAMPS = {
	VILLAGE: 'Villageois',
	WEREWOLF: 'Loups-Garous',
	LOVERS: 'Amoureux',
	NONE: 'Personne',
} as const
export type Camp = (typeof CAMPS)[keyof typeof CAMPS]

export const WINNER_LABELS: Record<Camp, string> = {
	[CAMPS.VILLAGE]: 'Le village gagne',
	[CAMPS.WEREWOLF]: 'Les loups-garous gagnent',
	[CAMPS.LOVERS]: 'Les amoureux gagnent',
	[CAMPS.NONE]: 'Personne ne gagne',
}

export const WEREWOLF_PHASE = {
	START: 'start',
	ROLES: 'roles',
	REVEAL: 'reveal',
	NIGHT: 'night',
	REPORT: 'report',
	HUNTER: 'hunter',
	DAY: 'day',
	RESULT: 'result',
} as const
export type WerewolfPhase = (typeof WEREWOLF_PHASE)[keyof typeof WEREWOLF_PHASE]

export const WEREWOLF_STEP = {
	SLEEP: 'sleep',
	CUPID: 'cupid',
	LOVERS: 'lovers',
	CLAIRVOYANT: 'clairvoyant',
	WEREWOLF: 'werewolf',
	WITCH: 'witch',
} as const
export type WerewolfStep = (typeof WEREWOLF_STEP)[keyof typeof WEREWOLF_STEP]

export const STEP_ORDER: WerewolfStep[] = [
	WEREWOLF_STEP.SLEEP,
	WEREWOLF_STEP.CUPID,
	WEREWOLF_STEP.LOVERS,
	WEREWOLF_STEP.CLAIRVOYANT,
	WEREWOLF_STEP.WEREWOLF,
	WEREWOLF_STEP.WITCH,
]

export const REPORT_SOURCE = {
	NIGHT: 'night',
	VOTE: 'vote',
	HUNTER: 'hunter',
} as const
export type ReportSource = (typeof REPORT_SOURCE)[keyof typeof REPORT_SOURCE]

export const DEATH_CAUSE = {
	WEREWOLF: 'werewolf',
	POISON: 'poison',
	VOTE: 'vote',
	HUNTER: 'hunter',
	GRIEF: 'grief',
} as const
export type DeathCause = (typeof DEATH_CAUSE)[keyof typeof DEATH_CAUSE]

export const CAUSE_LABELS: Record<DeathCause, string> = {
	[DEATH_CAUSE.WEREWOLF]: 'Dévoré(e) par les loups',
	[DEATH_CAUSE.POISON]: 'Empoisonné(e) par la sorcière',
	[DEATH_CAUSE.VOTE]: 'Éliminé(e) par le village',
	[DEATH_CAUSE.HUNTER]: 'Tué(e) par le chasseur',
	[DEATH_CAUSE.GRIEF]: 'Mort(e) de chagrin',
}

export const MOMENT = {
	NIGHT: 'Nuit',
	DAY: 'Jour',
} as const
export type Moment = (typeof MOMENT)[keyof typeof MOMENT]

export const MIN_PLAYERS = 4

export type Potions = {
	life: boolean
	death: boolean
}

export type Counts = Record<Role, number>
export type Options = Record<OptionRole, number>

export type When = {
	moment: Moment
	number: number
}

export type Death = {
	id: string
	cause: DeathCause
}

export type Fate = When & {
	cause: DeathCause
}

export type Member = Player & {
	role: Role
	fate: Fate | null
}
