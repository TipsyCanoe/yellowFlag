// pages/api/scan.js — Main scan route (server-side, keeps API key safe)

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { url } = req.body

  // TODO: import { extractVideoId, fetchCaptions } from '../../lib/youtube'
  // TODO: import { loadTerms } from '../../lib/termList'
  // TODO: import { scanTranscript } from '../../lib/scanner'

  // TODO: const videoId = extractVideoId(url)
  //   handle invalid URL → 400 error
  // TODO: const captions = await fetchCaptions(videoId)
  //   handle no captions available → 422 error with message
  //   handle private video → 403 error
  // TODO: const terms = loadTerms()
  // TODO: const flags = scanTranscript(captions, terms)
  // TODO: return { videoId, flags, summary: { high, medium, watch, total } }

  res.setHeader('Cache-Control', 's-maxage=60')
  res.status(200).json({ message: 'TODO: return scan results' })
}
