import { Module } from '@nestjs/common'
import { ConversationsService } from './conversations.service.js'
import { ConversationsController } from './conversations.controller.js'
import { GeminiApiService } from '../gemini-api/gemini-api.service.js'

@Module({
  controllers: [ConversationsController],
  providers: [ConversationsService, GeminiApiService]
})
export class ConversationsModule {}
