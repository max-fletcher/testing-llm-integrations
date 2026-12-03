import { Module } from '@nestjs/common'
import { GeminiApiService } from './gemini-api.service.js'
import { GeminiApiController } from './gemini-api.controller.js'

@Module({
  controllers: [GeminiApiController],
  providers: [GeminiApiService],
  exports: [GeminiApiService]
})
export class GeminiApiModule {}
