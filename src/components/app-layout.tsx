import { Outlet } from 'react-router'

export default function AppLayout() {
	return (
		<div className="bg-background fixed inset-0 overflow-y-auto overscroll-contain">
			<div className="mx-auto flex min-h-full w-full flex-col justify-start gap-4 p-4 md:hidden">
				<Outlet />
			</div>
		</div>
	)
}
