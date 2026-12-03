import { z } from 'zod'

export const sendMessageSchema = z.object({
  message: z.string().trim().min(1, 'Message cannot be empty').max(10000, 'Message cannot exceed 10000 characters')
})

export type TSendMessageDto = z.infer<typeof sendMessageSchema>
