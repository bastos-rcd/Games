import { CircleX, Undo } from 'lucide-react'
import { useState } from 'react'

import ConfirmDialog from '@/components/ui/confirm-dialog'

import { speak } from '@/features/darts/lib/speak'
import { dartsStore } from '@/features/darts/lib/store'
import { NUMBERS } from '@/features/darts/lib/variables'
import type { Player } from '@/features/players/lib/variables'

type DartsTargetProps = {
	player: Player
}

export default function DartsTarget({ player }: DartsTargetProps) {
	const {
		stop,
		players,
		classment,
		addClassment,
		removeClassment,
		darts,
		addDart,
		removeDart,
	} = dartsStore()

	const [multiplier, setMultiplier] = useState<1 | 2 | 3>(1)
	const [stopping, setStopping] = useState<boolean>(false)

	const handleClick = (value: number, multiplier: number) => {
		const totalScore = value * multiplier

		let label =
			multiplier === 2
				? `D${value}`
				: multiplier === 3
					? `T${value}`
					: `${totalScore}`

		const allPlayerDarts = darts.filter((d) => d.player.id === player.id)

		const currentTurnCount = allPlayerDarts.length % 3

		const previousTurnsDarts = allPlayerDarts.slice(
			0,
			allPlayerDarts.length - currentTurnCount,
		)

		const currentTurnDarts = allPlayerDarts.slice(
			allPlayerDarts.length - currentTurnCount,
		)

		const scoreAtStartOfTurn = previousTurnsDarts.reduce(
			(a, b) => a + b.score,
			0,
		)
		const scoreScoredThisTurn = currentTurnDarts.reduce(
			(a, b) => a + b.score,
			0,
		)

		if (301 - (scoreAtStartOfTurn + scoreScoredThisTurn + totalScore) < 0) {
			const dartsToAddCount = 3 - currentTurnCount
			const compensationScore = -scoreScoredThisTurn

			for (let i = 0; i < dartsToAddCount; i++) {
				addDart({
					id: crypto.randomUUID(),
					label: i === 0 ? 'OUT' : '0',
					score: i === 0 ? compensationScore : 0,
					player,
				})
			}

			speak('bust', player.name)
			return
		}

		if (301 - (scoreAtStartOfTurn + scoreScoredThisTurn + totalScore) === 0) {
			if (!classment.includes(player)) {
				addClassment(player)
			}

			addDart({
				id: crypto.randomUUID(),
				label,
				score: totalScore,
				player,
			})

			speak('finish', player.name, totalScore)
			return
		}

		addDart({
			id: crypto.randomUUID(),
			label,
			score: totalScore,
			player,
		})

		if (currentTurnCount === 2) {
			const turnScore = scoreScoredThisTurn + totalScore

			if (turnScore <= 20) speak('low', player.name, turnScore)
			else if (turnScore >= 60) speak('high', player.name, turnScore)
			else speak('turn', player.name, turnScore)
		}
	}

	const handleCancel = () => {
		if (darts.length === 0) return

		const lastDart = darts[darts.length - 1]

		const playerDarts = darts.filter((d) => d.player.id === lastDart.player.id)
		const scoreBeforeCancel = playerDarts.reduce((acc, d) => acc + d.score, 0)

		if (scoreBeforeCancel === 301) {
			const playerInClassment = players.find((p) => p.id === lastDart.player.id)
			if (playerInClassment) removeClassment(playerInClassment.id)
		}

		removeDart(lastDart.id)
	}

	return (
		<div className="grid grid-cols-7 gap-1">
			{NUMBERS.map((num) => (
				<button
					key={num}
					className="bg-border aspect-square rounded-xl font-semibold disabled:opacity-50"
					onClick={() => {
						handleClick(num, multiplier)
						setMultiplier(1)
					}}
					disabled={num * multiplier > 60}
				>
					{num}
				</button>
			))}

			<button
				className={`bg-info/75 col-span-2 rounded-xl font-semibold ${multiplier === 2 && 'opacity-50'}`}
				onClick={() => setMultiplier(multiplier === 2 ? 1 : 2)}
			>
				DOUBLE
			</button>

			<button
				className={`bg-success/75 col-span-2 rounded-xl font-semibold ${multiplier === 3 && 'opacity-50'}`}
				onClick={() => setMultiplier(multiplier === 3 ? 1 : 3)}
			>
				TRIPLE
			</button>

			<button
				className="bg-warning/75 flex aspect-square items-center justify-center rounded-xl"
				onClick={() => {
					setMultiplier(1)
					handleCancel()
				}}
			>
				<Undo />
			</button>

			<button
				className="bg-error/75 flex aspect-square items-center justify-center rounded-xl"
				onClick={() => setStopping(true)}
			>
				<CircleX />
			</button>

			{stopping && (
				<ConfirmDialog
					title="Arrêter la partie ?"
					confirmLabel="Arrêter"
					onConfirm={stop}
					onCancel={() => setStopping(false)}
				/>
			)}
		</div>
	)
}
