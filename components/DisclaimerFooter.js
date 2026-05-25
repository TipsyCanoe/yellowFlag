// components/DisclaimerFooter.js
// Permanent footer — appears on every page, no exceptions

export default function DisclaimerFooter() {
  return (
    <footer className="disclaimer-footer">
      <p>
        YellowFlag is a community-powered tool. Results are not guaranteed.
        Always review your content personally before publishing.
        YellowFlag LLC assumes no responsibility for demonetization outcomes or lost revenue.
      </p>
      {/* TODO: link to open-source term list on GitHub */}
      {/* TODO: link to YouTube Advertiser-Friendly Content Policies */}
    </footer>
  )
}
