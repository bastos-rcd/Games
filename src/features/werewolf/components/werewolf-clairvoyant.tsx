import { useState } from 'react'

import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import { toggleSelection } from '@/lib/selection'

import WerewolfGrid from '@/features/werewolf/components/werewolf-grid'
import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { ROLES } from '@/features/werewolf/lib/variables'

export default function WerewolfClairvoyant() {
	const { members, nextStep } = werewolfStore()

	const [selected, setSelected] = useState<string[]>([])
	const [revealed, setRevealed] = useState<boolean>(false)

	const target = members.find((m) => m.id === selected[0])

	return (
		<>
			<div className="flex min-h-0 flex-1 flex-col justify-center gap-4">
				<WerewolfNarration
					title="Voyante, réveille-toi"
					text={
						revealed && target
							? `${target.name} est ${target.role}.`
							: 'Désigne le joueur dont tu veux connaître le rôle.'
					}
				/>

				{!revealed && (
					<WerewolfGrid
						selected={selected}
						disabled={(member) => member.role === ROLES.CLAIRVOYANT}
						onSelect={(member) =>
							setSelected(toggleSelection(selected, member.id, 1))
						}
					/>
				)}
			</div>

			<Divider />

			{!revealed ? (
				<Button
					disabled={selected.length === 0}
					onClick={() => setRevealed(true)}
				>
					Voir son rôle
				</Button>
			) : (
				<Button variant="dark" onClick={nextStep}>
					Se rendormir
				</Button>
			)}
		</>
	)
}
