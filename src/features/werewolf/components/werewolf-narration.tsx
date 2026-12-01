type WerewolfNarrationProps = {
	title: string
	text: string
}

export default function WerewolfNarration({
	title,
	text,
}: WerewolfNarrationProps) {
	return (
		<div className="flex flex-col items-center gap-2 text-center">
			<span className="text-lg font-bold">{title}</span>

			<p className="text-secondary text-sm">{text}</p>
		</div>
	)
}
