// Scripture / motivation adapter. Offline-safe: serves a faith-neutral verse
// from the curated bank, themed to the moment. Swap in live APIs (quran.com,
// bhagavad-gita) later without touching callers.
import { verseByTheme, VERSES } from '../data/content'

export async function getVerse(theme = 'courage') {
  // (live fetch could go here; we keep it instant + offline for the demo)
  return verseByTheme(theme)
}

export const allVerses = VERSES
