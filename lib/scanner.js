// lib/scanner.js — Core transcript scanning engine

export function scanTranscript(captionLines, terms) {
  const flags = []

  for (const line of captionLines) {
    const normalized = line.text.toLowerCase()

    for (const term of terms) {
      // TODO: whole-word boundary match: new RegExp(`\\b${term.term}\\b`, 'i')
      //   IMPORTANT: prevents "skill" matching "kill", "area" matching "are" etc.
      // TODO: if match found, build flag object:
      // {
      //   timestamp: line.timestamp,   // '00:04:23'
      //   seconds:   line.seconds,     // 263 (for YouTube deep link)
      //   term:      term.term,
      //   level:     term.level,       // 'high' | 'medium' | 'watch'
      //   category:  term.category,
      //   note:      term.note,
      //   context:   buildContext(captionLines, line, term.term)
      // }
    }
  }

  // TODO: deduplicate — same term + same timestamp = one flag
  // TODO: sort by seconds ascending
  // TODO: group into { high: [], medium: [], watch: [] }
  // TODO: return { high, medium, watch, total: flags.length }
}

function buildContext(lines, matchedLine, term) {
  // TODO: find 5 words before + 5 words after the matched term
  //   may need to look into adjacent caption lines
  // TODO: return string: "...before words [TERM] after words..."
  //   TERM should be wrapped so the UI can highlight it
}
