import WerewolfDay from '@/features/werewolf/components/werewolf-day'
import WerewolfHunter from '@/features/werewolf/components/werewolf-hunter'
import WerewolfNight from '@/features/werewolf/components/werewolf-night'
import WerewolfReport from '@/features/werewolf/components/werewolf-report'
import WerewolfResult from '@/features/werewolf/components/werewolf-result'
import WerewolfReveal from '@/features/werewolf/components/werewolf-reveal'
import WerewolfRoles from '@/features/werewolf/components/werewolf-roles'
import WerewolfStart from '@/features/werewolf/components/werewolf-start'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { WEREWOLF_PHASE } from '@/features/werewolf/lib/variables'

export default function WerewolfPage() {
	const { phase } = werewolfStore()

	switch (phase) {
		case WEREWOLF_PHASE.START:
			return <WerewolfStart />
		case WEREWOLF_PHASE.ROLES:
			return <WerewolfRoles />
		case WEREWOLF_PHASE.REVEAL:
			return <WerewolfReveal />
		case WEREWOLF_PHASE.NIGHT:
			return <WerewolfNight />
		case WEREWOLF_PHASE.REPORT:
			return <WerewolfReport />
		case WEREWOLF_PHASE.HUNTER:
			return <WerewolfHunter />
		case WEREWOLF_PHASE.DAY:
			return <WerewolfDay />
		case WEREWOLF_PHASE.RESULT:
			return <WerewolfResult />
	}
}
