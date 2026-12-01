import { shuffle } from '@/lib/shuffle'

import {
	CAMPS,
	CAUSE_LABELS,
	DEATH_CAUSE,
	ROLES,
	WEREWOLF_STEP,
	type Camp,
	type Counts,
	type Death,
	type Fate,
	type Member,
	type OptionRole,
	type Options,
	type Role,
	type When,
	type WerewolfStep,
} from '@/features/werewolf/lib/variables'

export const OPTION_ROLES: OptionRole[] = [
	ROLES.WEREWOLF,
	ROLES.WITCH,
	ROLES.CLAIRVOYANT,
	ROLES.CUPID,
	ROLES.HUNTER,
]

export function getMaxWerewolves(total: number): number {
	return Math.max(1, Math.floor((total - 1) / 2))
}

export function getCounts(total: number, options: Options): Counts {
	const werewolves = Math.min(
		Math.max(options[ROLES.WEREWOLF], 1),
		getMaxWerewolves(total),
	)

	let free = total - werewolves

	const take = (role: OptionRole): number => {
		const count = Math.min(options[role], 1, free)
		free -= count

		return count
	}

	const witch = take(ROLES.WITCH)
	const clairvoyant = take(ROLES.CLAIRVOYANT)
	const cupid = take(ROLES.CUPID)
	const hunter = take(ROLES.HUNTER)

	return {
		[ROLES.CIVIL]: free,
		[ROLES.WEREWOLF]: werewolves,
		[ROLES.WITCH]: witch,
		[ROLES.CLAIRVOYANT]: clairvoyant,
		[ROLES.CUPID]: cupid,
		[ROLES.HUNTER]: hunter,
	}
}

export function pickRoles(counts: Counts): Role[] {
	const roles = (Object.keys(counts) as Role[]).flatMap((role) =>
		Array.from({ length: counts[role] }, () => role),
	)

	return shuffle(roles)
}

function hasAlive(members: Member[], role: Role): boolean {
	return members.some((m) => m.fate === null && m.role === role)
}

export function isStepActive(
	step: WerewolfStep,
	context: { night: number; members: Member[]; lovers: string[] },
): boolean {
	const first = context.night === 1

	switch (step) {
		case WEREWOLF_STEP.SLEEP:
			return true
		case WEREWOLF_STEP.CUPID:
			return first && hasAlive(context.members, ROLES.CUPID)
		case WEREWOLF_STEP.LOVERS:
			return first && context.lovers.length === 2
		case WEREWOLF_STEP.CLAIRVOYANT:
			return hasAlive(context.members, ROLES.CLAIRVOYANT)
		case WEREWOLF_STEP.WEREWOLF:
			return hasAlive(context.members, ROLES.WEREWOLF)
		case WEREWOLF_STEP.WITCH:
			return hasAlive(context.members, ROLES.WITCH)
	}
}

export function applyDeaths(
	members: Member[],
	lovers: string[],
	kills: Death[],
	when: When,
): { members: Member[]; deaths: Death[]; hunter: boolean } {
	const dead = new Set(members.filter((m) => m.fate !== null).map((m) => m.id))
	const queue: Death[] = [...kills]
	const deaths: Death[] = []

	while (queue.length > 0) {
		const death = queue.shift()!
		if (dead.has(death.id)) continue

		dead.add(death.id)
		deaths.push(death)

		if (lovers.includes(death.id)) {
			const other = lovers.find((id) => id !== death.id)
			if (other) queue.push({ id: other, cause: DEATH_CAUSE.GRIEF })
		}
	}

	return {
		members: members.map((member) => {
			const death = deaths.find((d) => d.id === member.id)

			return death
				? { ...member, fate: { cause: death.cause, ...when } }
				: member
		}),
		deaths,
		hunter: deaths.some(
			(d) => members.find((m) => m.id === d.id)?.role === ROLES.HUNTER,
		),
	}
}

export function pickWinner(members: Member[], lovers: string[]): Camp | null {
	const alive = members.filter((m) => m.fate === null)

	if (alive.length === 0) return CAMPS.NONE

	const wolves = alive.filter((m) => m.role === ROLES.WEREWOLF).length
	const others = alive.length - wolves

	const couple = members.filter((m) => lovers.includes(m.id))
	const mixed =
		couple.length === 2 &&
		couple.filter((m) => m.role === ROLES.WEREWOLF).length === 1

	if (mixed && alive.length === 2 && alive.every((m) => lovers.includes(m.id)))
		return CAMPS.LOVERS

	if (wolves === 0) return CAMPS.VILLAGE
	if (wolves >= others) return CAMPS.WEREWOLF

	return null
}

export function isWinner(
	member: Member,
	winner: Camp,
	lovers: string[],
): boolean {
	switch (winner) {
		case CAMPS.VILLAGE:
			return member.role !== ROLES.WEREWOLF
		case CAMPS.WEREWOLF:
			return member.role === ROLES.WEREWOLF
		case CAMPS.LOVERS:
			return lovers.includes(member.id)
		default:
			return false
	}
}

export function getPartner(
	member: Member,
	members: Member[],
	lovers: string[],
): Member | undefined {
	if (!lovers.includes(member.id)) return undefined

	return members.find((m) => m.id !== member.id && lovers.includes(m.id))
}

export function describeFate(fate: Fate | null): string {
	if (!fate) return 'Survivant'

	return `${CAUSE_LABELS[fate.cause]} · ${fate.moment} ${fate.number}`
}
