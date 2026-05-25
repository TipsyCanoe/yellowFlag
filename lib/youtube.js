// lib/youtube.js — YouTube Data API helpers

export function extractVideoId(url) {
  // TODO: handle formats:
  //   https://youtube.com/watch?v=VIDEO_ID
  //   https://youtu.be/VIDEO_ID
  //   https://youtube.com/shorts/VIDEO_ID
  // TODO: return video ID string or throw on invalid URL
}

export async function fetchCaptions(videoId) {
  const apiKey = process.env.YOUTUBE_API_KEY

  // Step 1 — get caption track list
  // TODO: GET https://www.googleapis.com/youtube/v3/captions
  //   params: part=snippet, videoId, key
  // TODO: find English track (or first available)
  // TODO: note whether it's auto-generated or manual (surfaces in UI)

  // Step 2 — download caption track
  // TODO: GET https://www.googleapis.com/youtube/v3/captions/{captionId}
  //   params: tfmt=srt (or vtt), key
  // TODO: parse SRT/VTT → array of { timestamp: '00:04:23', seconds: 263, text: '...' }

  // TODO: return { lines: [...], captionType: 'auto' | 'manual', videoTitle }
}
