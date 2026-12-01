import Badge from '@/components/ui/badge'

import { ROLE_VARIANTS, type Member } from '@/features/undercover/lib/variables'

type UndercoverMemberProps = {
	member: Member
	voting: boolean
	onClick: (member: Member) => void
}

export default function UndercoverMember({
	member,
	voting,
	onClick,
}: UndercoverMemberProps) {
	const out = member.eliminated !== null

	let style = 'border-border bg-surface'
	if (out) style = 'border-border bg-surface opacity-50'
	else if (voting) style = 'border-accent bg-accent/10'

	return (
		<button
			type="button"
			disabled={out}
			onClick={() => onClick(member)}
			className={`${style} flex h-20 flex-col items-center justify-center gap-1 rounded-2xl border p-2 text-center transition-transform active:scale-95`}
		>
			<span className="max-w-full truncate font-semibold">{member.name}</span>

			{out && <Badge variant={ROLE_VARIANTS[member.role]}>{member.role}</Badge>}
		</button>
	)
}
