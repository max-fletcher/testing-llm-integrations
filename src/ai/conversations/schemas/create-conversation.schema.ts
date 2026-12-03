import { z } from 'zod'

export const createConversationSchema = z.object({})

export type TCreateConversationDto = z.infer<typeof createConversationSchema>
