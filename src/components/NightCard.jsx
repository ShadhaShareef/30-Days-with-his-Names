import Card from './Card'
import Field, { Input, Textarea, Select } from './Field'

const SALAH_OPTIONS = [
  { value: '', label: 'Select…' },
  { value: 'Weak', label: 'Weak' },
  { value: 'Okay', label: 'Okay' },
  { value: 'Focused', label: 'Focused' },
]

const QURAN_OPTIONS = [
  { value: '', label: 'Select…' },
  { value: 'Yes', label: 'Yes' },
  { value: 'Somewhat', label: 'Somewhat' },
  { value: 'No', label: 'No' },
]

const FALLBACK_NIGHT_PROMPT = 'Did I live this Name today?'

export default function NightCard({
  nameContent,
  livedThisName,
  onLivedThisNameChange,
  salahPresence,
  onSalahPresenceChange,
  quranEngagement,
  onQuranEngagementChange,
  mistake,
  onMistakeChange,
  gratitude,
  onGratitudeChange,
  onMarkComplete,
  nightCompleted,
}) {
  const nightPrompt = nameContent?.nightPrompt || FALLBACK_NIGHT_PROMPT
  return (
    <Card className="space-y-4" data-style={nameContent?.style}>
      <Field label={nightPrompt} id="night-lived">
        <Textarea
          id="night-lived"
          value={livedThisName}
          onChange={(e) => onLivedThisNameChange(e.target.value)}
          placeholder={nameContent?.nightPrompt || 'Reflect on the day…'}
        />
      </Field>
      <Field label="Salah presence" id="night-salah">
        <Select
          id="night-salah"
          options={SALAH_OPTIONS}
          value={salahPresence}
          onChange={(e) => onSalahPresenceChange(e.target.value)}
        />
      </Field>
      <Field label="Qur’an engagement" id="night-quran">
        <Select
          id="night-quran"
          options={QURAN_OPTIONS}
          value={quranEngagement}
          onChange={(e) => onQuranEngagementChange(e.target.value)}
        />
      </Field>
      <Field label="One mistake" id="night-mistake">
        <Input
          id="night-mistake"
          value={mistake}
          onChange={(e) => onMistakeChange(e.target.value)}
          placeholder="Brief reflection"
        />
      </Field>
      <Field label="One gratitude / duʿāʾ" id="night-gratitude">
        <Textarea
          id="night-gratitude"
          value={gratitude}
          onChange={(e) => onGratitudeChange(e.target.value)}
          placeholder="What are you grateful for? A duʿāʾ?"
        />
      </Field>
      {!nightCompleted ? (
        <button
          type="button"
          onClick={onMarkComplete}
          className="w-full rounded-xl bg-emerald-muted/80 text-navy font-medium py-3 transition-opacity duration-150 hover:opacity-90"
        >
          Mark night complete
        </button>
      ) : (
        <p className="text-emerald-muted text-sm">Night complete</p>
      )}
    </Card>
  )
}
