import { useState } from 'react'

import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import { toggleSelection } from '@/lib/selection'

import WerewolfGrid from '@/features/werewolf/components/werewolf-grid'
import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { ROLES } from '@/features/werewolf/lib/variables'

export default function WerewolfHunter() {
	const { members, shoot } = werewolfStore()

	const [selected, setSelected] = useState<string[]>([])

	const hunter = members.find((m) => m.role === ROLES.HUNTER)

	return (
		<>
			<div className="flex min-h-0 flex-1 flex-col gap-4">
				<WerewolfNarration
					title="Le Chasseur est mort"
					text={`${hunter?.name}, désigne le joueur que tu emportes avec toi.`}
				/>

				<WerewolfGrid
					selected={selected}
					onSelect={(member) =>
						setSelected(toggleSelection(selected, member.id, 1))
					}
				/>
			</div>

			<Divider />

			<Button
				disabled={selected.length === 0}
				onClick={() => shoot(selected[0])}
			>
				Tirer
			</Button>
		</>
	)
}
