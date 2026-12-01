import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { werewolfStore } from '@/features/werewolf/lib/store'

export default function WerewolfLovers() {
	const { members, lovers, nextStep } = werewolfStore()

	const couple = members
		.filter((m) => lovers.includes(m.id))
		.map((m) => m.name)
		.join(' et ')

	return (
		<>
			<div className="flex flex-1 flex-col justify-center">
				<WerewolfNarration
					title="Amoureux, réveillez-vous"
					text={`Cupidon se rendort. Réveille ${couple} : ils se découvrent puis se rendorment.`}
				/>
			</div>

			<Divider />

			<Button onClick={nextStep}>Les amoureux se rendorment</Button>
		</>
	)
}
