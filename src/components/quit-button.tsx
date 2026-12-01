import { useNavigate } from 'react-router-dom'

import Button from '@/components/ui/button'

export default function QuitButton() {
	const navigate = useNavigate()

	return (
		<Button variant="dark" onClick={() => navigate('/')}>
			Quitter
		</Button>
	)
}
