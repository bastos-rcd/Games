import Badge from '@/components/ui/badge'

import {
	ROLE_DESCRIPTIONS,
	ROLE_VARIANTS,
	type Member,
} from '@/features/werewolf/lib/variables'

type WerewolfSecretProps = {
	member: Member
}

export default function WerewolfSecret({ member }: WerewolfSecretProps) {
	return (
		<div className="flex flex-col items-center gap-2 text-center">
			<span className="text-secondary text-sm">Tu es</span>

			<Badge variant={ROLE_VARIANTS[member.role]}>{member.role}</Badge>

			<p className="text-secondary text-sm">{ROLE_DESCRIPTIONS[member.role]}</p>
		</div>
	)
}
