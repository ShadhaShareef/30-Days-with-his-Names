import { useState } from 'react'
import Card from './Card'
import Layout from './Layout'
import Field, { Input, Select } from './Field'

const FOCUS_OPTIONS = [
  { value: 'presence', label: 'Presence' },
  { value: 'closeness', label: 'Closeness' },
  { value: 'discipline', label: 'Discipline' },
]

export default function ProfileGate({ users, activeUser, setActiveUser, createUser, updateUser, children }) {
  const [showCreate, setShowCreate] = useState(false)
  const [newName, setNewName] = useState('')
  const [newStartDate, setNewStartDate] = useState('')
  const [newFocus, setNewFocus] = useState('presence')
  const [newMaghribTime, setNewMaghribTime] = useState('18:30')

  if (activeUser) {
    return children
  }

  function handleCreate(e) {
    e.preventDefault()
    if (!newName.trim()) return
    const id = createUser({
      name: newName.trim(),
      startDate: newStartDate || undefined,
      focus: newFocus,
      maghribTime: newMaghribTime,
    })
    setActiveUser(id)
    setNewName('')
    setNewStartDate('')
    setNewFocus('presence')
    setNewMaghribTime('18:30')
    setShowCreate(false)
  }

  if (users.length === 0) {
    return (
      <Layout>
        <h1 className="font-display font-semibold text-2xl text-gray-100 mb-2">30 Days with His Names</h1>
        <p className="text-gray-400 text-sm mb-6">Create your profile to begin.</p>
        <Card>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <Field label="Your name" id="new-name">
              <Input
                id="new-name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Aisha"
                required
              />
            </Field>
            <Field label="Ramadan start date" id="new-start">
              <Input
                id="new-start"
                type="date"
                value={newStartDate}
                onChange={(e) => setNewStartDate(e.target.value)}
              />
            </Field>
            <Field label="Focus" id="new-focus">
              <Select
                id="new-focus"
                options={FOCUS_OPTIONS}
                value={newFocus}
                onChange={(e) => setNewFocus(e.target.value)}
              />
            </Field>
            <Field label="Maghrib time (for Morning/Night switch)" id="new-maghrib">
              <Input
                id="new-maghrib"
                type="time"
                value={newMaghribTime}
                onChange={(e) => setNewMaghribTime(e.target.value)}
              />
            </Field>
            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-muted text-navy font-medium py-3 transition-opacity duration-150 hover:opacity-90"
            >
              Start
            </button>
          </form>
        </Card>
      </Layout>
    )
  }

  return (
    <Layout>
      <h1 className="font-display font-semibold text-2xl text-gray-100 mb-2">30 Days with His Names</h1>
      <p className="text-gray-400 text-sm mb-6">Choose a profile.</p>
      <div className="flex flex-col gap-3">
        {users.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => setActiveUser(u.id)}
            className="rounded-[20px] bg-navy-light border border-navy-muted/50 p-4 text-left text-gray-200 transition-colors duration-150 hover:border-emerald-muted/50"
          >
            <span className="font-medium">{u.name || 'Unnamed'}</span>
            {u.streak > 0 && (
              <span className="ml-2 text-emerald-muted text-sm">Streak: {u.streak}</span>
            )}
          </button>
        ))}
        {!showCreate ? (
          <button
            type="button"
            onClick={() => setShowCreate(true)}
            className="rounded-[20px] border border-dashed border-navy-muted text-gray-400 py-4 transition-colors duration-150 hover:border-emerald-muted/50 hover:text-emerald-muted"
          >
            + Add profile
          </button>
        ) : (
          <Card>
            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <Field label="Name" id="add-name">
                <Input
                  id="add-name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Profile name"
                  required
                />
              </Field>
              <Field label="Ramadan start date" id="add-start">
                <Input
                  id="add-start"
                  type="date"
                  value={newStartDate}
                  onChange={(e) => setNewStartDate(e.target.value)}
                />
              </Field>
              <Field label="Focus" id="add-focus">
                <Select
                  id="add-focus"
                  options={FOCUS_OPTIONS}
                  value={newFocus}
                  onChange={(e) => setNewFocus(e.target.value)}
                />
              </Field>
              <Field label="Maghrib time" id="add-maghrib">
                <Input
                  id="add-maghrib"
                  type="time"
                  value={newMaghribTime}
                  onChange={(e) => setNewMaghribTime(e.target.value)}
                />
              </Field>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="flex-1 rounded-xl border border-navy-muted text-gray-400 py-3 transition-colors duration-150"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-emerald-muted text-navy font-medium py-3 transition-opacity duration-150 hover:opacity-90"
                >
                  Add
                </button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </Layout>
  )
}
