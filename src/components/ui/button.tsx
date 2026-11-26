import type { ComponentProps } from 'react'

const VARIANTS = {
	light: 'bg-surface border-border text-primary border',
	dark: 'bg-primary border-primary text-surface border',
	danger: 'bg-surface border-error text-error border',
}

type ButtonProps = ComponentProps<'button'> & {
	variant?: 'light' | 'dark' | 'danger'
}

export default function Button({
	children,
	variant = 'light',
	type = 'button',
	disabled,
	className = '',
	...props
}: ButtonProps) {
	return (
		<button
			{...props}
			type={type}
			disabled={disabled}
			className={`${VARIANTS[variant]} flex items-center justify-center rounded-xl p-2 font-semibold uppercase transition-transform active:scale-95 disabled:opacity-50 ${className}`}
		>
			{children}
		</button>
	)
}
