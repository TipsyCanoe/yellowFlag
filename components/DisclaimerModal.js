// components/DisclaimerModal.js
// Non-dismissible gate before first scan — must click "I Understand"

export default function DisclaimerModal({ onAck }) {
  function handleAck() {
    sessionStorage.setItem('disclaimer_ack', 'true')
    onAck()
  }

  return (
    <div className="disclaimer-overlay">
      <div className="disclaimer-modal">
        {/* TODO: YellowFlag logo */}
        <h2>Before You Scan</h2>
        <p>
          YellowFlag is a community-powered tool. No automated scan is
          exhaustive or guaranteed to catch every demonetization risk.
          YouTube's policies change frequently and without notice.
        </p>
        <p>
          <strong>
            Always review your content personally before publishing.
            YellowFlag LLC assumes no responsibility for demonetization
            outcomes, lost revenue, or policy strikes of any kind.
          </strong>
        </p>
        {/* TODO: full disclaimer text from spec doc */}
        <button onClick={handleAck}>
          I Understand — Run My Scan
        </button>
      </div>
    </div>
  )
}
