import type { Event } from '@/features/darts/lib/variables'

const message: Record<Event, (name: string, score?: number) => string> = {
	low: (name, score) => `C'est faible ${name}, ${score} points.`,
	turn: (name, score) => `${score} points pour ${name}.`,
	high: (name, score) => `Monstre ${name}, ${score} points.`,
	bust: (name) => `Raté ${name} !`,
	finish: (name) => `Bravo ${name}, tu as terminé !`,
}

export function speak(event: Event, name: string, score?: number): void {
	if (!window.speechSynthesis) return

	window.speechSynthesis.cancel()
	const utterance = new SpeechSynthesisUtterance(message[event](name, score))
	utterance.lang = 'fr-FR'
	utterance.rate = 1
	utterance.pitch = 1
	window.speechSynthesis.speak(utterance)
}
