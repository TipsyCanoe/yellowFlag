// lib/termList.js — Load and normalize community term list

import terms from '../data/terms.json'

export function loadTerms() {
  // TODO: normalize all terms to lowercase for matching
  // TODO: validate each entry has: term, level, category, note
  // TODO: return cleaned array
  return terms
}

// data/terms.json shape:
// [
//   { "term": "example", "level": "high", "category": "violence", "note": "Policy 4.2" },
//   { "term": "example2", "level": "medium", "category": "profanity", "note": "" },
// ]
//
// Levels: "high" | "medium" | "watch"
// Categories: violence | profanity | drugs | firearms | hate | controversial | sensitive_event | financial_scam
//
// TODO: source a community term list from GitHub
//   search: "youtube demonetization word list" — several maintained repos exist
//   credit the source in a comment here
