import UndercoverGame from '@/features/undercover/components/undercover-game'
import UndercoverResult from '@/features/undercover/components/undercover-result'
import UndercoverReveal from '@/features/undercover/components/undercover-reveal'
import UndercoverStart from '@/features/undercover/components/undercover-start'
import { undercoverStore } from '@/features/undercover/lib/store'
import { UNDERCOVER_PHASE } from '@/features/undercover/lib/variables'

export default function UndercoverPage() {
	const { phase } = undercoverStore()

	if (phase === UNDERCOVER_PHASE.START) return <UndercoverStart />

	if (phase === UNDERCOVER_PHASE.REVEAL) return <UndercoverReveal />

	if (phase === UNDERCOVER_PHASE.RESULT) return <UndercoverResult />

	return <UndercoverGame />
}
