export const BUZZER_COLORS = {
	BLUE: 'bleu',
	RED: 'rouge',
	NONE: '',
} as const
export type BuzzerColor = (typeof BUZZER_COLORS)[keyof typeof BUZZER_COLORS]
