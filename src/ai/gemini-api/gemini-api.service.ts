import { BadGatewayException, Injectable, ServiceUnavailableException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Content, GoogleGenAI } from '@google/genai'
import { TGeminiGenerateResponseDto } from '../schemas/prompt.schema.js'

@Injectable()
export class GeminiApiService {
  private readonly ai: GoogleGenAI
  private readonly model: string

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY')

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured')
    }

    this.ai = new GoogleGenAI({ apiKey })
    this.model = this.configService.get<string>('GEMINI_MODEL') ?? 'gemini-3.5-flash-lite'
  }

  async generateResponse(geminiGenerateResponseApiDto: TGeminiGenerateResponseDto, history: Content[] = []): Promise<string> {
    try {
      // history contains all previous messages in the conversation.
      // systemInstruction defines the model's behavior.
      // temperature controls response variability.
      // maxOutputTokens limits the generated response.
      // A new Chat instance is created for every request.
      const chat = await this.ai.chats.create({
        model: this.model,
        config: {
          systemInstruction: `
            You are a helpful programming assistant.

            Explain technical concepts clearly.
            Prefer readable and maintainable code.
            Use TypeScript examples when appropriate.
          `,
          temperature: 0.7,
          maxOutputTokens: 2048
        }
      })

      const response = await chat.sendMessage({
        message: geminiGenerateResponseApiDto.prompt
      })

      if (!response.text) {
        throw new ServiceUnavailableException('Gemini returned an empty response')
      }

      return response.text
    } catch (error) {
      console.log('generateResponse Error', error)
      if (error instanceof ServiceUnavailableException || error instanceof BadGatewayException) {
        throw error
      }

      throw new BadGatewayException('Failed to generate AI response')
    }
  }
}
