import { BrowserRouter, Route, Routes } from 'react-router'

import AppLayout from '@/components/app-layout'

import BuzzerPage from '@/features/buzzer/pages/buzzer'
import GamesPage from '@/features/games/pages/games'

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<AppLayout />}>
					<Route index element={<GamesPage />} />

					<Route path="buzzer" element={<BuzzerPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}
