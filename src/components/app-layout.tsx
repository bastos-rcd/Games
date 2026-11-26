import { Outlet } from 'react-router'

export default function AppLayout() {
	return (
		<main className="bg-background fixed inset-0 mx-auto flex max-h-dvh overscroll-contain">
			<div className="flex min-h-full flex-1 flex-col justify-start gap-4 overflow-hidden p-4 md:hidden">
				<Outlet />
			</div>
		</main>
	)
}
