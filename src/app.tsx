import { BrowserRouter, Route, Routes } from 'react-router'

import AppLayout from '@/components/app-layout'

import GamesPage from '@/features/games/pages/games'

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<AppLayout />}>
					<Route index element={<GamesPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}
