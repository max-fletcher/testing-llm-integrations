import { Body, Controller, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common'
import { ConversationsService } from './conversations.service.js'
import { type TSendMessageDto, sendMessageSchema } from './schemas/send-message.schema.js'
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe.js'

@Controller('conversations')
export class ConversationsController {
  constructor(private readonly conversationsService: ConversationsService) {}

  @Post()
  createConversation() {
    return this.conversationsService.createConversation()
  }

  @Get(':id')
  getConversation(@Param('id', ParseUUIDPipe) id: string) {
    return this.conversationsService.getConversation(id)
  }

  @Get(':id/messages')
  getMessages(@Param('id', ParseUUIDPipe) id: string) {
    return this.conversationsService.getMessages(id)
  }

  @Post(':id/messages')
  sendMessage(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(new ZodValidationPipe(sendMessageSchema))
    dto: TSendMessageDto
  ) {
    return this.conversationsService.sendMessage(id, dto.message)
  }
}
