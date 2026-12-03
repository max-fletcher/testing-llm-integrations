import { Injectable, NotFoundException } from '@nestjs/common'
import type { Content } from '@google/genai'
import { GeminiApiService } from '../gemini-api/gemini-api.service.js'
import { PrismaService } from '../../prisma/prisma.service.js'
import { TGeminiGenerateResponseDto } from '../schemas/prompt.schema.js'

@Injectable()
export class ConversationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly aiService: GeminiApiService
  ) {}

  async createConversation() {
    return this.prisma.conversation.create({
      data: {}
    })
  }

  async getConversation(id: string) {
    const conversation = await this.prisma.conversation.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: {
            createdAt: 'asc'
          }
        }
      }
    })

    if (!conversation) {
      throw new NotFoundException('Conversation not found')
    }

    return conversation
  }

  async getMessages(conversationId: string) {
    const conversation = await this.prisma.conversation.findUnique({
      where: { id: conversationId },
      select: { id: true }
    })

    if (!conversation) {
      throw new NotFoundException('Conversation not found')
    }

    return this.prisma.message.findMany({
      where: { conversationId },
      orderBy: {
        createdAt: 'asc'
      }
    })
  }

  async sendMessage(conversationId: string, message: string) {
    // 1. Verify that the conversation exists.
    const conversation = await this.prisma.conversation.findUnique({
      where: { id: conversationId }
    })

    if (!conversation) {
      throw new NotFoundException('Conversation not found')
    }

    // 2. Retrieve the most recent 20 messages.
    const previousMessages = await this.prisma.message.findMany({
      where: { conversationId },
      orderBy: {
        createdAt: 'desc'
      },
      take: 20
    })

    // 3. Convert database messages into Gemini's expected format.
    const history: Content[] = previousMessages.reverse().map((item) => ({
      role: item.role === 'USER' ? 'user' : 'model',
      parts: [{ text: item.content }]
    }))

    const data = { prompt: message } as TGeminiGenerateResponseDto

    // 4. Generate the response.
    const response = await this.aiService.generateResponse(data, history)

    // 5. Persist the user message and Gemini response.
    const [userMessage, assistantMessage] = await this.prisma.$transaction(async (tx) => {
      const userMessage = await tx.message.create({
        data: {
          conversationId,
          role: 'USER',
          content: message
        }
      })

      const assistantMessage = await tx.message.create({
        data: {
          conversationId,
          role: 'MODEL',
          content: response
        }
      })

      await tx.conversation.update({
        where: { id: conversationId },
        data: {
          title: conversation.title === 'New conversation' ? message.slice(0, 60) : conversation.title
        }
      })

      return [userMessage, assistantMessage]
    })

    return {
      conversationId,
      userMessage,
      assistantMessage
    }
  }
}
