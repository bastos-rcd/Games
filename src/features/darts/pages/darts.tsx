import DartsGame from '@/features/darts/components/darts-game'
import DartsResult from '@/features/darts/components/darts-result'
import DartsStart from '@/features/darts/components/darts-start'
import { dartsStore } from '@/features/darts/lib/store'

export default function DartsPage() {
	const { status, darts } = dartsStore()

	if (!status && darts.length == 0) return <DartsStart />

	if (!status && darts.length > 0) return <DartsResult />

	return <DartsGame />
}
