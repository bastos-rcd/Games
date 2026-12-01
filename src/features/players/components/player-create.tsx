import { Plus } from 'lucide-react'
import { useState, type SubmitEvent } from 'react'

import Button from '@/components/ui/button'
import Field from '@/components/ui/field'

import { PLAYER_NAME_MAX, type Player } from '@/features/players/lib/variables'

type PlayerCreateProps = {
	players: Player[]
	onAdd: (player: Player) => void
}

export default function PlayerCreate({ players, onAdd }: PlayerCreateProps) {
	const [error, setError] = useState<string>()

	const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault()

		const form = e.currentTarget
		const data = new FormData(form)
		const name = String(data.get('name')).trim()

		if (name.length === 0) {
			setError('Entrer un nom de joueur')
			return
		}

		if (players.some((p) => p.name.toLowerCase() === name.toLowerCase())) {
			setError('Ce joueur existe déjà')
			return
		}

		setError(undefined)
		onAdd({ id: crypto.randomUUID(), name })
		form.reset()
	}

	return (
		<form onSubmit={handleSubmit} noValidate className="flex flex-row gap-4">
			<Field
				label="Nom du joueur"
				error={error}
				name="name"
				type="text"
				inputMode="text"
				maxLength={PLAYER_NAME_MAX}
			/>

			<Button
				type="submit"
				aria-label="Ajouter le joueur"
				className={`h-fit ${error ? 'self-center' : 'self-end'}`}
			>
				<Plus />
			</Button>
		</form>
	)
}
