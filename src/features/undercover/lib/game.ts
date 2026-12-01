import { pickRandom } from '@/lib/random'
import { shuffle } from '@/lib/shuffle'

import {
	ROLES,
	type Counts,
	type Member,
	type Role,
	type Words,
} from '@/features/undercover/lib/variables'

export function canHaveMister(total: number): boolean {
	return total >= 5
}

export function getMaxUndercovers(total: number, mister: number): number {
	return Math.max(1, Math.floor((total - 2 * mister - 1) / 2))
}

export function getCounts(
	total: number,
	undercovers: number,
	mister: number,
): Counts {
	const m = canHaveMister(total) ? Math.min(mister, 1) : 0
	const u = Math.min(Math.max(undercovers, 1), getMaxUndercovers(total, m))

	return { civils: total - u - m, undercovers: u, mister: m }
}

export function countRoles(members: Member[]): Counts {
	return {
		civils: members.filter((m) => m.role === ROLES.CIVIL).length,
		undercovers: members.filter((m) => m.role === ROLES.UNDERCOVER).length,
		mister: members.filter((m) => m.role === ROLES.MISTER).length,
	}
}

export function pickRoles({ civils, undercovers, mister }: Counts): Role[] {
	return shuffle([
		...Array.from({ length: civils }, () => ROLES.CIVIL),
		...Array.from({ length: undercovers }, () => ROLES.UNDERCOVER),
		...Array.from({ length: mister }, () => ROLES.MISTER),
	])
}

export function pickStarter(members: Member[]): string {
	const candidates = members.filter((m) => m.role !== ROLES.MISTER)

	return pickRandom(candidates).id
}

export function getWord(role: Role, words: Words): string | null {
	if (role === ROLES.MISTER) return null

	return role === ROLES.UNDERCOVER ? words.undercover : words.civil
}

export function pickWinner(members: Member[]): Role | null {
	const { civils, undercovers, mister } = countRoles(
		members.filter((m) => m.eliminated === null),
	)

	if (undercovers === 0 && mister === 0) return ROLES.CIVIL
	if (undercovers > 0 && civils <= undercovers) return ROLES.UNDERCOVER
	if (undercovers === 0 && civils <= mister) return ROLES.MISTER

	return null
}
