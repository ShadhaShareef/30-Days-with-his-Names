import { useState, useEffect } from 'react'
import Card from './Card'
import Layout from './Layout'
import Field, { Input, Select } from './Field'

const FOCUS_OPTIONS = [
  { value: 'presence', label: 'Presence' },
  { value: 'closeness', label: 'Closeness' },
  { value: 'discipline', label: 'Discipline' },
]

export default function Settings({ activeUser, users, updateUser, setActiveUser, onClose }) {
  const [name, setName] = useState(activeUser?.name ?? '')
  const [startDate, setStartDate] = useState(activeUser?.startDate ?? '')
  const [focus, setFocus] = useState(activeUser?.focus ?? 'presence')
  const [maghribTime, setMaghribTime] = useState(activeUser?.maghribTime ?? '18:30')

  useEffect(() => {
    if (activeUser) {
      setName(activeUser.name ?? '')
      setStartDate(activeUser.startDate ?? '')
      setFocus(activeUser.focus ?? 'presence')
      setMaghribTime(activeUser.maghribTime ?? '18:30')
    }
  }, [activeUser?.id])

  function handleSave(e) {
    e.preventDefault()
    if (activeUser) {
      updateUser(activeUser.id, { name: name.trim(), startDate, focus, maghribTime })
    }
    onClose?.()
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-semibold text-xl text-gray-100">Settings</h2>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 hover:text-gray-200 transition-colors duration-150"
          aria-label="Close"
        >
          Done
        </button>
      </div>
      <Card className="mb-6">
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <Field label="Your name" id="settings-name">
            <Input
              id="settings-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </Field>
          <Field label="Ramadan start date" id="settings-start">
            <Input
              id="settings-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </Field>
          <Field label="Focus" id="settings-focus">
            <Select
              id="settings-focus"
              options={FOCUS_OPTIONS}
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
            />
          </Field>
          <Field label="Maghrib time" id="settings-maghrib">
            <Input
              id="settings-maghrib"
              type="time"
              value={maghribTime}
              onChange={(e) => setMaghribTime(e.target.value)}
            />
          </Field>
          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-muted text-navy font-medium py-3 transition-opacity duration-150 hover:opacity-90"
          >
            Save
          </button>
        </form>
      </Card>
      <h3 className="font-display font-medium text-lg text-gray-200 mb-3">Switch profile</h3>
      <div className="flex flex-col gap-2">
        {users.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => {
              setActiveUser(u.id)
              onClose?.()
            }}
            className={`rounded-xl py-3 px-4 text-left transition-colors duration-150 ${
              u.id === activeUser?.id
                ? 'bg-emerald-soft border border-emerald-muted/50 text-gray-100'
                : 'bg-navy-light border border-navy-muted/50 text-gray-300 hover:border-navy-muted'
            }`}
          >
            {u.name || 'Unnamed'}
            {u.streak > 0 && <span className="text-emerald-muted text-sm ml-2">Streak: {u.streak}</span>}
          </button>
        ))}
      </div>
    </Layout>
  )
}
