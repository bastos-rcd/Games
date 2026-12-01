import { type ComponentProps } from 'react'

type FieldProps = ComponentProps<'input'> & {
	label: string
	error?: string
}

export default function Field({
	label,
	error,
	className,
	...props
}: FieldProps) {
	return (
		<label className="flex w-full flex-col gap-1">
			<span className="text-secondary text-sm font-medium">{label}</span>

			<input
				{...props}
				aria-invalid={error ? true : undefined}
				className={`bg-surface text-primary rounded-xl border p-2 outline-none ${
					error ? 'border-error' : 'border-border'
				} ${className ?? ''}`}
			/>

			{error && <span className="text-error text-sm">{error}</span>}
		</label>
	)
}
