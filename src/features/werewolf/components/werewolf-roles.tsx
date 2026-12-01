import Button from '@/components/ui/button'
import Counter from '@/components/ui/counter'
import Divider from '@/components/ui/divider'

import {
	getCounts,
	getMaxWerewolves,
	OPTION_ROLES,
} from '@/features/werewolf/lib/game'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { ROLES, type OptionRole } from '@/features/werewolf/lib/variables'

export default function WerewolfRoles() {
	const { players, options, setOption, start, toPlayers } = werewolfStore()

	const counts = getCounts(players.length, options)

	const max = (role: OptionRole): number => {
		if (role === ROLES.WEREWOLF)
			return Math.min(
				getMaxWerewolves(players.length),
				counts[ROLES.WEREWOLF] + counts[ROLES.CIVIL],
			)

		return counts[role] === 1 || counts[ROLES.CIVIL] > 0 ? 1 : 0
	}

	return (
		<>
			<span className="self-end font-semibold">{players.length} joueur(s)</span>

			<div className="no-scrollbar flex flex-1 flex-col gap-4 overflow-y-auto">
				{OPTION_ROLES.map((role) => (
					<div
						key={role}
						className="flex flex-row items-center justify-between gap-4"
					>
						<span className="font-semibold">{role}</span>

						<Counter
							value={counts[role]}
							onChange={(value) => setOption(role, value)}
							min={role === ROLES.WEREWOLF ? 1 : 0}
							max={max(role)}
						/>
					</div>
				))}

				<div className="flex flex-row items-center justify-between gap-4">
					<span className="font-semibold">{ROLES.CIVIL}</span>

					<span className="text-secondary w-24 text-center font-semibold">
						{counts[ROLES.CIVIL]}
					</span>
				</div>
			</div>

			<Divider />

			<Button onClick={start}>Jouer</Button>

			<Button variant="dark" onClick={toPlayers}>
				Retour
			</Button>
		</>
	)
}
