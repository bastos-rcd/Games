import { BrowserRouter, Route, Routes } from 'react-router'

import AppLayout from '@/components/app-layout'

import BuzzerPage from '@/features/buzzer/pages/buzzer'
import ChooserPage from '@/features/chooser/pages/chooser'
import DartsPage from '@/features/darts/pages/darts'
import GamesPage from '@/features/games/pages/games'
import UndercoverPage from '@/features/undercover/pages/undercover'
import WerewolfPage from '@/features/werewolf/pages/werewolf'

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<AppLayout />}>
					<Route index element={<GamesPage />} />

					<Route path="buzzer" element={<BuzzerPage />} />
					<Route path="chooser" element={<ChooserPage />} />
					<Route path="darts" element={<DartsPage />} />
					<Route path="undercover" element={<UndercoverPage />} />
					<Route path="werewolf" element={<WerewolfPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}
