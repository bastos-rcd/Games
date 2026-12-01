export const CHOOSER_DELAY = 3000
export const CHOOSER_MIN_TOUCHES = 2

export const CHOOSER_STATUS = {
	WAITING: 'waiting',
	COUNTDOWN: 'countdown',
	RESULT: 'result',
} as const
export type ChooserStatus = (typeof CHOOSER_STATUS)[keyof typeof CHOOSER_STATUS]

export type Touch = {
	id: number
	x: number
	y: number
}
