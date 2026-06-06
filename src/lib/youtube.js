// YouTube adapter (client). Asks the backend proxy, which uses a key if present
// or returns curated VODs. Always returns playable, embeddable videos.
import { STUDY_VIDEOS } from '../data/content'

const CAREER_VIDEOS = [
  { id: 'iCvmsMzlF7o', title: 'Why You Will Fail to Have a Great Career', channel: 'TEDx Talks', thumb: 'https://i.ytimg.com/vi/iCvmsMzlF7o/hqdefault.jpg' },
  { id: '5MgBikgcWnY', title: 'The First 20 Hours — How to Learn Anything', channel: 'TEDx Talks', thumb: 'https://i.ytimg.com/vi/5MgBikgcWnY/hqdefault.jpg' },
  { id: 'H14bBuluwB8', title: 'Grit: The Power of Passion and Perseverance', channel: 'TED', thumb: 'https://i.ytimg.com/vi/H14bBuluwB8/hqdefault.jpg' },
]

export async function findStudyVideos(query) {
  try {
    const res = await fetch(`/api/youtube?q=${encodeURIComponent(query || 'study focus')}`)
    if (!res.ok) throw new Error(`yt ${res.status}`)
    const data = await res.json()
    return Array.isArray(data.videos) && data.videos.length ? data.videos : STUDY_VIDEOS
  } catch {
    return STUDY_VIDEOS
  }
}

export async function findCareerVideos(query) {
  try {
    const res = await fetch(`/api/youtube?q=${encodeURIComponent(query || 'career guidance India')}&type=career`)
    if (!res.ok) throw new Error(`yt ${res.status}`)
    const data = await res.json()
    return Array.isArray(data.videos) && data.videos.length ? data.videos : CAREER_VIDEOS
  } catch {
    return CAREER_VIDEOS
  }
}

export const playlistSearchUrl = (query) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`

export const embedUrl = (id) =>
  `https://www.youtube.com/embed/${id}?autoplay=0&rel=0&modestbranding=1`

export const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`
