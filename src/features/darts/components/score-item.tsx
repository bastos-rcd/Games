type ScoreItemProps = {
	label?: string
}

export default function ScoreItem({ label }: ScoreItemProps) {
	return (
		<span className="bg-border size-10 content-center rounded-xl text-center">
			{label}
		</span>
	)
}
