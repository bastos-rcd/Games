import { Plus } from 'lucide-react'
import { useState, type SubmitEvent } from 'react'

import Button from '@/components/ui/button'
import Field from '@/components/ui/field'

import { dartsStore } from '@/features/darts/lib/store'

export default function PlayerCreate() {
	const { players, addPlayer } = dartsStore()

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
		addPlayer({ id: crypto.randomUUID(), name })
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
			/>

			<Button
				type="submit"
				className={`h-fit ${error ? 'self-center' : 'self-end'}`}
			>
				<Plus />
			</Button>
		</form>
	)
}
