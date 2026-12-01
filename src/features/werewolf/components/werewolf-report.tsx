import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { werewolfStore } from '@/features/werewolf/lib/store'
import {
	DEATH_CAUSE,
	REPORT_SOURCE,
	ROLE_VARIANTS,
	type ReportSource,
} from '@/features/werewolf/lib/variables'

const TITLES: Record<ReportSource, (night: number) => string> = {
	[REPORT_SOURCE.NIGHT]: (night) => `Jour ${night}`,
	[REPORT_SOURCE.VOTE]: () => 'Le village a voté',
	[REPORT_SOURCE.HUNTER]: () => 'Le Chasseur a tiré',
}

export default function WerewolfReport() {
	const { night, members, deaths, source, proceed } = werewolfStore()

	let text = 'Le Chasseur emporte avec lui…'
	if (source === REPORT_SOURCE.VOTE) text = 'Le village a éliminé…'
	if (source === REPORT_SOURCE.NIGHT)
		text =
			deaths.length === 0
				? "Le village se réveille : personne n'est mort cette nuit."
				: 'Le village se réveille et découvre…'

	return (
		<>
			<div className="flex flex-1 flex-col items-center justify-center gap-4">
				<WerewolfNarration title={TITLES[source](night)} text={text} />

				<div className="flex w-full flex-col gap-2">
					{deaths.map((death) => {
						const member = members.find((m) => m.id === death.id)
						if (!member) return null

						return (
							<div
								key={death.id}
								className="border-border bg-surface flex flex-row items-center gap-2 rounded-2xl border p-2"
							>
								<div className="flex min-w-0 flex-1 flex-col gap-1">
									<span className="truncate font-semibold">{member.name}</span>

									{death.cause === DEATH_CAUSE.GRIEF && (
										<span className="text-secondary text-xs">
											Mort(e) de chagrin
										</span>
									)}
								</div>

								<Badge variant={ROLE_VARIANTS[member.role]}>
									{member.role}
								</Badge>
							</div>
						)
					})}
				</div>
			</div>

			<Divider />

			<Button onClick={proceed}>Continuer</Button>
		</>
	)
}
