// pages/index.js — URL input + scan trigger

import { useState } from 'react'
import DisclaimerModal from '../components/DisclaimerModal'
import DisclaimerFooter from '../components/DisclaimerFooter'
import ReportHeader from '../components/ReportHeader'
import FlagCard from '../components/FlagCard'

export default function Home() {
  const [url, setUrl] = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [disclaimerAck, setDisclaimerAck] = useState(
    typeof window !== 'undefined' && sessionStorage.getItem('disclaimer_ack')
  )

  async function runScan() {
    if (!disclaimerAck) return // modal handles this gate
    setLoading(true)
    setError(null)
    // TODO: fetch('/api/scan', { method: 'POST', body: JSON.stringify({ url }) })
    // TODO: const data = await res.json()
    // TODO: setResults(data)
    setLoading(false)
  }

  return (
    <div className="app">
      {!disclaimerAck && (
        <DisclaimerModal onAck={() => setDisclaimerAck(true)} />
      )}

      <header>
        {/* TODO: YellowFlag logo + tagline "No flags on the play." */}
      </header>

      <main>
        <div className="scan-input">
          <input
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="Paste YouTube URL — public or unlisted"
          />
          <button onClick={runScan} disabled={loading || !url}>
            {loading ? 'Running the tape...' : 'Scan Video'}
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {results && (
          <>
            <ReportHeader results={results} />
            {/* TODO: map results.flags → <FlagCard key={f.seconds} flag={f} /> */}
            {/* TODO: group by level: high first, then medium, then watch */}
          </>
        )}
      </main>

      <DisclaimerFooter />
    </div>
  )
}
