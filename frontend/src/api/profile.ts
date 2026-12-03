import api from './client'

export interface SocialLink {
  id: number
  platform: string
  label: string
  url: string
  icon: string
}

export interface SiteProfile {
  full_name: string
  headline: string
  tagline: string
  short_intro: string
  about: string
  engineering_approach: string
  interests: string
  profile_image: string | null
  resume_file: string | null
  email: string
  location: string
  is_available: boolean
  social_links: SocialLink[]
}

export const getProfile = async (): Promise<SiteProfile> => {
  const response = await api.get<SiteProfile>('/profile/')
  return response.data
}