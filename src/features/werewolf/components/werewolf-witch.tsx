import { useState } from 'react'

import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import { toggleSelection } from '@/lib/selection'

import WerewolfGrid from '@/features/werewolf/components/werewolf-grid'
import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { werewolfStore } from '@/features/werewolf/lib/store'

export default function WerewolfWitch() {
	const { members, victim, potions, brew, nextStep } = werewolfStore()

	const [selected, setSelected] = useState<string[]>([])
	const [save, setSave] = useState<boolean>(false)

	const target = members.find((m) => m.id === victim)

	return (
		<>
			<div className="flex min-h-0 flex-1 flex-col justify-center gap-4">
				<WerewolfNarration
					title="Sorcière, réveille-toi"
					text={
						target
							? `Les loups ont attaqué ${target.name}.`
							: "Personne n'a été attaqué cette nuit."
					}
				/>

				{potions.life && target && (
					<Button
						variant={save ? 'dark' : 'light'}
						onClick={() => setSave(!save)}
					>
						{save ? `${target.name} sera sauvé(e)` : `Sauver ${target.name}`}
					</Button>
				)}

				{potions.death && (
					<>
						<p className="text-secondary text-center text-sm">
							Potion de mort : touche un joueur pour l'empoisonner.
						</p>

						<WerewolfGrid
							selected={selected}
							onSelect={(member) =>
								setSelected(toggleSelection(selected, member.id, 1))
							}
						/>
					</>
				)}

				{!potions.life && !potions.death && (
					<p className="text-secondary text-center text-sm">
						Tu n'as plus de potion.
					</p>
				)}
			</div>

			<Divider />

			<Button
				onClick={() => {
					brew(save, selected[0] ?? null)
					nextStep()
				}}
			>
				Se rendormir
			</Button>
		</>
	)
}
