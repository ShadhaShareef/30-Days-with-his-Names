import Card from './Card'
import Field, { Input } from './Field'
import { QURAN_MICRO_PROMPT_TEXT } from '../lib/content'

const FALLBACK = {
  liveMessage: 'Today, live by this Name in every moment.',
  salahFocus: 'In Salah, focus on presence and meaning.',
  duaActivation: 'Call upon Him by this Name in your duʿāʾ today.',
  morningPrompt: 'One intention for today',
}

export default function MorningCard({ nameContent, intention, onIntentionChange, onMarkComplete, morningCompleted }) {
  const c = nameContent || FALLBACK
  return (
    <Card className="space-y-5" data-style={nameContent?.style}>
      <p className="text-gray-300 text-sm leading-relaxed">{c.liveMessage}</p>
      <p className="text-gray-300 text-sm leading-relaxed">{c.salahFocus}</p>
      <p className="text-gray-400 text-sm">{QURAN_MICRO_PROMPT_TEXT}</p>
      <p className="text-gray-400 text-sm">{c.duaActivation}</p>
      <Field label="One intention for today" id="morning-intention">
        <Input
          id="morning-intention"
          value={intention}
          onChange={(e) => onIntentionChange(e.target.value)}
          placeholder={c.morningPrompt}
        />
      </Field>
      {!morningCompleted ? (
        <button
          type="button"
          onClick={onMarkComplete}
          className="w-full rounded-xl bg-emerald-muted/80 text-navy font-medium py-3 transition-opacity duration-150 hover:opacity-90"
        >
          Mark morning complete
        </button>
      ) : (
        <p className="text-emerald-muted text-sm">Morning complete</p>
      )}
    </Card>
  )
}
