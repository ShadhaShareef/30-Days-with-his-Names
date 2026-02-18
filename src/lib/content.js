const LIVE_BY = {
  presence: 'Today, be present with this Name in every moment.',
  closeness: 'Today, draw closer to Him through this Name.',
  discipline: 'Today, let this Name shape your actions and habits.',
}

const SALAH_FOCUS = {
  presence: 'In Salah, focus on presence: one breath, one moment, with Him.',
  closeness: 'In Salah, seek closeness: let each rakaʿah bring you nearer.',
  discipline: 'In Salah, hold the discipline: fixed times, full attention.',
}

const QURAN_MICRO_PROMPT = 'Read or listen to a little Qur’an today—even a few verses—with this Name in mind.'

const DUA_ACTIVATION = 'Call upon Him by this Name in your duʿāʾ today.'

export function getLiveByMessage(focus) {
  return LIVE_BY[focus] ?? LIVE_BY.presence
}

export function getSalahFocus(focus) {
  return SALAH_FOCUS[focus] ?? SALAH_FOCUS.presence
}

export const QURAN_MICRO_PROMPT_TEXT = QURAN_MICRO_PROMPT
export const DUA_ACTIVATION_TEXT = DUA_ACTIVATION
