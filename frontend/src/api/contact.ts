
import api from './client'

export interface ContactMessagePayload {
  name: string
  email: string
  subject: string
  message: string
  website?: string
}

export interface ContactResponse {
  detail: string
}

export async function sendContactMessage(
  payload: ContactMessagePayload,
): Promise<ContactResponse> {
  const response = await api.post<ContactResponse>(
    '/contact/',
    payload,
  )

  return response.data
}
