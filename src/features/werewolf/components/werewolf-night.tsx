import WerewolfClairvoyant from '@/features/werewolf/components/werewolf-clairvoyant'
import WerewolfCupid from '@/features/werewolf/components/werewolf-cupid'
import WerewolfLovers from '@/features/werewolf/components/werewolf-lovers'
import WerewolfSleep from '@/features/werewolf/components/werewolf-sleep'
import WerewolfWitch from '@/features/werewolf/components/werewolf-witch'
import WerewolfWolves from '@/features/werewolf/components/werewolf-wolves'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { WEREWOLF_STEP } from '@/features/werewolf/lib/variables'

export default function WerewolfNight() {
	const { night, step } = werewolfStore()

	const key = `${night}-${step}`

	switch (step) {
		case WEREWOLF_STEP.SLEEP:
			return <WerewolfSleep key={key} />
		case WEREWOLF_STEP.CUPID:
			return <WerewolfCupid key={key} />
		case WEREWOLF_STEP.LOVERS:
			return <WerewolfLovers key={key} />
		case WEREWOLF_STEP.CLAIRVOYANT:
			return <WerewolfClairvoyant key={key} />
		case WEREWOLF_STEP.WEREWOLF:
			return <WerewolfWolves key={key} />
		case WEREWOLF_STEP.WITCH:
			return <WerewolfWitch key={key} />
	}
}
