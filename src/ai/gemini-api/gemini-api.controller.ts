import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common'
import { GeminiApiService } from './gemini-api.service.js'
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe.js'
import { type TGeminiGenerateResponseDto, generateSchema } from '../schemas/prompt.schema.js'

@Controller('gemini-api')
export class GeminiApiController {
  constructor(private readonly geminiApiService: GeminiApiService) {}

  @Post()
  async generateResponse(@Body(new ZodValidationPipe(generateSchema)) GeminiGenerateResponseApiDto: TGeminiGenerateResponseDto) {
    const response = await this.geminiApiService.generateResponse(GeminiGenerateResponseApiDto)

    return response
  }
}
