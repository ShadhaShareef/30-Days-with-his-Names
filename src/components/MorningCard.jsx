import Card from './Card'
import Field, { Input } from './Field'
import { getLiveByMessage, getSalahFocus, QURAN_MICRO_PROMPT_TEXT, DUA_ACTIVATION_TEXT } from '../lib/content'

export default function MorningCard({ focus, intention, onIntentionChange, onMarkComplete, morningCompleted }) {
  return (
    <Card className="space-y-5">
      <p className="text-gray-300 text-sm leading-relaxed">{getLiveByMessage(focus)}</p>
      <p className="text-gray-300 text-sm leading-relaxed">{getSalahFocus(focus)}</p>
      <p className="text-gray-400 text-sm">{QURAN_MICRO_PROMPT_TEXT}</p>
      <p className="text-gray-400 text-sm">{DUA_ACTIVATION_TEXT}</p>
      <Field label="One intention for today" id="morning-intention">
        <Input
          id="morning-intention"
          value={intention}
          onChange={(e) => onIntentionChange(e.target.value)}
          placeholder="e.g. I will remember this Name when I feel impatient"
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
