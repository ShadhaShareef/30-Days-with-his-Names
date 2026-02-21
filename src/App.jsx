import { useState, useEffect, useMemo } from 'react'
import Layout from './components/Layout'
import ProfileGate from './components/ProfileGate'
import Settings from './components/Settings'
import TodayHeader from './components/TodayHeader'
import NameCard from './components/NameCard'
import MorningCard from './components/MorningCard'
import NightCard from './components/NightCard'
import WeeklyReflectionCard from './components/WeeklyReflectionCard'
import { useAppState } from './hooks/useAppState'
import { useNames } from './hooks/useNames'
import { getOrCreateDayEntry } from './lib/storage'
import { getRamadanDay, getMode, isWeeklyDay } from './lib/date'
import { deriveStreak } from './lib/streak'

function MainContent({
  activeUser,
  ramadanDay,
  mode,
  isWeekly,
  names,
  dayEntry,
  updateDay,
  setShowSettings,
}) {
  const todayName =
  names && ramadanDay != null && names[ramadanDay - 1]
    ? names[ramadanDay - 1]
    : null
  
  const handleMorningIntention = (value) => {
    updateDay(activeUser.id, ramadanDay, { morning: { intention: value } })
  }
  const handleMarkMorningComplete = () => {
    updateDay(activeUser.id, ramadanDay, { morning: { completedAt: new Date().toISOString() } })
  }
  const handleNightField = (field, value) => {
    updateDay(activeUser.id, ramadanDay, { night: { [field]: value } })
  }
  const handleMarkNightComplete = () => {
    updateDay(activeUser.id, ramadanDay, { night: { completedAt: new Date().toISOString() } })
  }
  const handleWeeklyReflection = (value) => {
    updateDay(activeUser.id, ramadanDay, { weekly: { reflection: value } })
  }
  const handleMarkWeeklyComplete = () => {
    updateDay(activeUser.id, ramadanDay, { weekly: { completedAt: new Date().toISOString() } })
  }

  return (
    <Layout>
      <TodayHeader user={activeUser} onOpenSettings={() => setShowSettings(true)} />
      {ramadanDay != null && (
        <>
          <NameCard names={names} day={ramadanDay} />
          {mode === 'morning' ? (
            <MorningCard
              nameContent={todayName}
              intention={dayEntry.morning?.intention ?? ''}
              onIntentionChange={handleMorningIntention}
              onMarkComplete={handleMarkMorningComplete}
              morningCompleted={!!dayEntry.morning?.completedAt}
            />
          ) : isWeekly ? (
            <WeeklyReflectionCard
              nameContent={todayName}
              reflection={dayEntry.weekly?.reflection ?? ''}
              onReflectionChange={handleWeeklyReflection}
              onMarkComplete={handleMarkWeeklyComplete}
              weeklyCompleted={!!dayEntry.weekly?.completedAt}
            />
          ) : (
            <NightCard
              nameContent={todayName}
              livedThisName={dayEntry.night?.livedThisName ?? ''}
              onLivedThisNameChange={(v) => handleNightField('livedThisName', v)}
              salahPresence={dayEntry.night?.salahPresence ?? ''}
              onSalahPresenceChange={(v) => handleNightField('salahPresence', v)}
              quranEngagement={dayEntry.night?.quranEngagement ?? ''}
              onQuranEngagementChange={(v) => handleNightField('quranEngagement', v)}
              mistake={dayEntry.night?.mistake ?? ''}
              onMistakeChange={(v) => handleNightField('mistake', v)}
              gratitude={dayEntry.night?.gratitude ?? ''}
              onGratitudeChange={(v) => handleNightField('gratitude', v)}
              onMarkComplete={handleMarkNightComplete}
              nightCompleted={!!dayEntry.night?.completedAt}
            />
          )}
        </>
      )}
      {ramadanDay == null && (
        <p className="text-gray-400 text-sm">Set your Ramadan start date in Settings to see today’s content.</p>
      )}
    </Layout>
  )
}

function App() {
  const {
    activeUser,
    users,
    setActiveUser,
    createUser,
    updateUser,
    updateDay,
  } = useAppState()
  const { names } = useNames()
  const [showSettings, setShowSettings] = useState(false)

  const ramadanDay = getRamadanDay(activeUser?.startDate)
  const mode = getMode(activeUser?.maghribTime)
  const isWeekly = isWeeklyDay(ramadanDay)

  const dayEntry = useMemo(
    () => (activeUser && ramadanDay != null ? getOrCreateDayEntry(activeUser, ramadanDay) : null),
    [activeUser, activeUser?.days, ramadanDay]
  )

  // Sync streak when user days or ramadan day change
  useEffect(() => {
    if (!activeUser || ramadanDay == null) return
    const derived = deriveStreak(activeUser, ramadanDay)
    if (derived !== activeUser.streak) {
      updateUser(activeUser.id, { streak: derived })
    }
  }, [activeUser?.id, activeUser?.days, ramadanDay, updateUser])

  return (
    <ProfileGate
      users={users}
      activeUser={activeUser}
      setActiveUser={setActiveUser}
      createUser={createUser}
      updateUser={updateUser}
    >
      {showSettings ? (
        <Settings
          activeUser={activeUser}
          users={users}
          updateUser={updateUser}
          setActiveUser={setActiveUser}
          onClose={() => setShowSettings(false)}
        />
      ) : (
        <MainContent
          activeUser={activeUser}
          ramadanDay={ramadanDay}
          mode={mode}
          isWeekly={isWeekly}
          names={names}
          dayEntry={dayEntry}
          updateDay={updateDay}
          setShowSettings={setShowSettings}
        />
      )}
    </ProfileGate>
  )
}

export default App
