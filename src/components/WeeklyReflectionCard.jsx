import Card from './Card'
import Field, { Textarea } from './Field'

const FALLBACK_WEEKLY_PROMPT = 'Week reflection — how did this Name show up in your week?'

export default function WeeklyReflectionCard({ nameContent, reflection, onReflectionChange, onMarkComplete, weeklyCompleted }) {
  const prompt = nameContent?.nightPrompt
    ? `How did ${nameContent.meaning} show up in your week?`
    : FALLBACK_WEEKLY_PROMPT
  return (
    <Card className="space-y-4" data-style={nameContent?.style}>
      <p className="text-gray-300 text-sm">{prompt}</p>
      <Field label="Reflection" id="weekly-reflection">
        <Textarea
          id="weekly-reflection"
          value={reflection}
          onChange={(e) => onReflectionChange(e.target.value)}
          placeholder={nameContent?.nightPrompt ? `Reflect on ${nameContent.meaning} this week…` : 'Write your weekly reflection…'}
          className="min-h-[120px]"
        />
      </Field>
      {!weeklyCompleted ? (
        <button
          type="button"
          onClick={onMarkComplete}
          className="w-full rounded-xl bg-emerald-muted/80 text-navy font-medium py-3 transition-opacity duration-150 hover:opacity-90"
        >
          Mark weekly reflection complete
        </button>
      ) : (
        <p className="text-emerald-muted text-sm">Weekly reflection complete</p>
      )}
    </Card>
  )
}
