import Badge from '@/components/ui/badge'

import PlayerGrid from '@/features/players/components/player-grid'
import { werewolfStore } from '@/features/werewolf/lib/store'
import { ROLE_VARIANTS, type Member } from '@/features/werewolf/lib/variables'

type WerewolfGridProps = {
	selected?: string[]
	disabled?: (member: Member) => boolean
	onSelect?: (member: Member) => void
}

export default function WerewolfGrid({
	selected,
	disabled,
	onSelect,
}: WerewolfGridProps) {
	const { members } = werewolfStore()

	return (
		<PlayerGrid
			players={members}
			selected={selected}
			disabled={(member) =>
				member.fate !== null || (disabled?.(member) ?? false)
			}
			footer={(member) =>
				member.fate !== null && (
					<Badge variant={ROLE_VARIANTS[member.role]}>{member.role}</Badge>
				)
			}
			onSelect={onSelect}
		/>
	)
}
