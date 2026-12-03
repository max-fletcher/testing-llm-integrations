import { Controller } from '@nestjs/common'
import { GeminiApiService } from './gemini-api.service.js'

@Controller('gemini-api')
export class GeminiApiController {
  constructor(private readonly geminiApiService: GeminiApiService) {}

  // @Post()
  // async generateResponse(@Body(new ZodValidationPipe(generateSchema)) GeminiGenerateResponseApiDto: TGeminiGenerateResponseDto) {
  //   const response = await this.geminiApiService.generateResponse(GeminiGenerateResponseApiDto)

  //   return response
  // }
}
