import { useState } from 'react'

import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import { toggleSelection } from '@/lib/selection'

import WerewolfGrid from '@/features/werewolf/components/werewolf-grid'
import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { werewolfStore } from '@/features/werewolf/lib/store'

export default function WerewolfCupid() {
	const { setLovers, nextStep } = werewolfStore()

	const [selected, setSelected] = useState<string[]>([])

	return (
		<>
			<div className="flex min-h-0 flex-1 flex-col gap-4">
				<WerewolfNarration
					title="Cupidon, réveille-toi"
					text="Désigne les deux joueurs qui tomberont amoureux."
				/>

				<WerewolfGrid
					selected={selected}
					onSelect={(member) =>
						setSelected(toggleSelection(selected, member.id, 2))
					}
				/>
			</div>

			<Divider />

			<Button
				disabled={selected.length !== 2}
				onClick={() => {
					setLovers(selected)
					nextStep()
				}}
			>
				Unir
			</Button>
		</>
	)
}
