// components/ReportHeader.js — Summary at top of results

export default function ReportHeader({ results }) {
  const { videoId, summary, videoTitle, captionType } = results

  const thumbUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
  // NOTE: no API call needed for thumbnail — YouTube serves it by video ID

  return (
    <div className="report-header">
      {/* TODO: <img src={thumbUrl} alt={videoTitle} /> */}
      {/* TODO: <h2>{videoTitle}</h2> */}

      {/* Summary badge row */}
      {/* TODO: 🔴 {summary.high} High  🟡 {summary.medium} Medium  🟢 {summary.watch} Watch */}

      {/* Caption type warning */}
      {/* TODO: if captionType === 'auto': show "Auto-generated captions — verify accuracy" */}
      {/* TODO: if captionType === 'manual': show "Manual captions used" */}

      {/* TODO: "Open on YouTube" → https://youtube.com/watch?v={videoId} */}

      {/* Export button */}
      {/* TODO: build plain-text report string, trigger download or copy to clipboard */}
      {/* Format:
          YellowFlag Report — {videoTitle}
          Scanned: {date}
          ----------------------------------------
          [HIGH]   00:04:23 — "term" — Violence
          [MEDIUM] 00:11:07 — "term" — Profanity
          ...
          YellowFlag LLC — review all content personally before publishing. */}
    </div>
  )
}
