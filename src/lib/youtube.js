// YouTube adapter (client). Asks the backend proxy, which uses a key if present
// or returns curated VODs. Always returns playable, embeddable videos.
import { STUDY_VIDEOS } from '../data/content'

const CAREER_VIDEOS = [
  { id: 'Mk0U0L4A0k4', title: 'How to Choose the Right Career Path', channel: 'Skillopedia', thumb: 'https://i.ytimg.com/vi/Mk0U0L4A0k4/hqdefault.jpg' },
  { id: 'Tt08Km5IY2M', title: 'Career Guidance for Students — Complete Roadmap', channel: 'Apni Kaksha', thumb: 'https://i.ytimg.com/vi/Tt08Km5IY2M/hqdefault.jpg' },
  { id: 'zxJM0HDSg1A', title: 'How to Prepare for Placements & Interviews', channel: 'CodeHelp', thumb: 'https://i.ytimg.com/vi/zxJM0HDSg1A/hqdefault.jpg' },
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
