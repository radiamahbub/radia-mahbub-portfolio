
import { useMutation } from '@tanstack/react-query'
import {
  sendContactMessage,
  type ContactMessagePayload,
} from '@/api/contact'

export function useContact() {
  return useMutation({
    mutationFn: (payload: ContactMessagePayload) =>
      sendContactMessage(payload),
  })
}
