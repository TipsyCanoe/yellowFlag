// components/FlagCard.js — Single flag result

export default function FlagCard({ flag, videoId }) {
  const ytLink = `https://youtube.com/watch?v=${videoId}&t=${flag.seconds}`

  const levelColors = {
    high:   'var(--red)',
    medium: 'var(--yellow)',
    watch:  'var(--green)',
  }

  return (
    <div className="flag-card" style={{ borderLeft: `4px solid ${levelColors[flag.level]}` }}>
      {/* TODO: Risk level badge — colored pill */}
      {/* TODO: <a href={ytLink} target="_blank">{flag.timestamp}</a> — clickable deep link */}
      {/* TODO: Flagged term highlighted in context string */}
      {/*   "...before [FLAGGED TERM] after..." */}
      {/*   bold + yellow highlight on the matched term */}
      {/* TODO: Category label (e.g. "Violence", "Profanity") */}
      {/* TODO: flag.note if present — small italic text */}
      <p>Flag at {flag.timestamp} — {flag.term} ({flag.level})</p>
    </div>
  )
}
