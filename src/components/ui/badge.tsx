import type { ReactNode } from 'react'

const VARIANTS = {
	neutral: 'bg-border text-primary',
	accent: 'bg-accent/10 text-accent',
	info: 'bg-info/10 text-info',
	success: 'bg-success/10 text-success',
	warning: 'bg-warning/10 text-warning',
	error: 'bg-error/10 text-error',
}

export type BadgeVariant = keyof typeof VARIANTS

type BadgeProps = {
	children: ReactNode
	variant?: BadgeVariant
}

export default function Badge({ children, variant = 'neutral' }: BadgeProps) {
	return (
		<span
			className={`${VARIANTS[variant]} rounded-xl px-2 py-0.5 text-xs font-semibold uppercase`}
		>
			{children}
		</span>
	)
}
