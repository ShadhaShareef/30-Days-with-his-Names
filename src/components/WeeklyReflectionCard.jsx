import Card from './Card'
import Field, { Textarea } from './Field'

export default function WeeklyReflectionCard({ reflection, onReflectionChange, onMarkComplete, weeklyCompleted }) {
  return (
    <Card className="space-y-4">
      <p className="text-gray-300 text-sm">Week reflection — how did this Name show up in your week?</p>
      <Field label="Reflection" id="weekly-reflection">
        <Textarea
          id="weekly-reflection"
          value={reflection}
          onChange={(e) => onReflectionChange(e.target.value)}
          placeholder="Write your weekly reflection…"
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
