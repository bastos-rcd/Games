import { useState } from 'react'

import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import { toggleSelection } from '@/lib/selection'

import WerewolfGrid from '@/features/werewolf/components/werewolf-grid'
import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { ROLES } from '@/features/werewolf/lib/variables'

export default function WerewolfWolves() {
	const { members, setVictim, nextStep } = werewolfStore()

	const [selected, setSelected] = useState<string[]>([])

	const pack = members
		.filter((m) => m.fate === null && m.role === ROLES.WEREWOLF)
		.map((m) => m.name)
		.join(', ')

	return (
		<>
			<div className="flex min-h-0 flex-1 flex-col gap-4">
				<WerewolfNarration
					title="Loups-Garous, réveillez-vous"
					text={`Meute : ${pack}. Choisissez votre victime.`}
				/>

				<WerewolfGrid
					selected={selected}
					disabled={(member) => member.role === ROLES.WEREWOLF}
					onSelect={(member) =>
						setSelected(toggleSelection(selected, member.id, 1))
					}
				/>
			</div>

			<Divider />

			<Button
				disabled={selected.length === 0}
				onClick={() => {
					setVictim(selected[0])
					nextStep()
				}}
			>
				Dévorer
			</Button>
		</>
	)
}
