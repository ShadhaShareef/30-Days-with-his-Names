import { getMode, getRamadanDay } from '../lib/date'

export default function TodayHeader({ user, onOpenSettings }) {
  const day = getRamadanDay(user?.startDate)
  const mode = getMode(user?.maghribTime)
  const today = new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })

  return (
    <header className="flex items-center justify-between">
      <div>
        <h1 className="font-display font-semibold text-xl text-gray-100">
          {day != null ? `Day ${day}` : 'Set start date'}
        </h1>
        <p className="text-gray-400 text-sm mt-0.5">
          {mode === 'morning' ? 'Morning' : 'Night'} · {today}
          {user?.streak > 0 && (
            <span className="text-emerald-muted ml-1">· {user.streak} day streak</span>
          )}
        </p>
      </div>
      <button
        type="button"
        onClick={onOpenSettings}
        className="text-gray-400 hover:text-gray-200 transition-colors duration-150 text-sm"
        aria-label="Settings"
      >
        Settings
      </button>
    </header>
  )
}
