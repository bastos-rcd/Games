import QuitGameButton from '@/components/quit-game-button'
import Button from '@/components/ui/button'
import Divider from '@/components/ui/divider'

import WerewolfNarration from '@/features/werewolf/components/werewolf-narration'
import { werewolfStore } from '@/features/werewolf/lib/store'

export default function WerewolfSleep() {
	const { night, nextStep, reset } = werewolfStore()

	return (
		<>
			<div className="flex flex-1 flex-col justify-center">
				<WerewolfNarration
					title={`Nuit ${night}`}
					text="Le village s'endort, tout le monde ferme les yeux."
				/>
			</div>

			<Divider />

			<Button onClick={nextStep}>La nuit commence</Button>

			<QuitGameButton onQuit={reset} />
		</>
	)
}
