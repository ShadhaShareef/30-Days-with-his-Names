import Card from './Card'
import { getNameForDay } from '../hooks/useNames'

export default function NameCard({ names, day }) {
  const name = getNameForDay(names, day)

  return (
    <Card data-style={name?.style}>
      {name ? (
        <>
          <p className="font-display text-2xl font-semibold text-emerald-muted text-right mb-1" dir="rtl">
            {name.arabic}
          </p>
          {name.transliteration && (
            <p className="text-emerald-accent/90 text-sm font-medium mb-1">{name.transliteration}</p>
          )}
          <p className="text-gray-200 font-medium">{name.meaning}</p>
          <p className="text-gray-400 text-sm mt-2">{name.description}</p>
        </>
      ) : (
        <p className="text-gray-500 italic">Coming soon</p>
      )}
    </Card>
  )
}
