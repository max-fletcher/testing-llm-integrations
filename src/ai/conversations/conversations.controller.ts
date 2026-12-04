import { Body, Controller, Get, Param, ParseUUIDPipe, Post, Query } from '@nestjs/common'
import { ConversationsService } from './conversations.service.js'
import { type TSendMessageDto, sendMessageSchema } from './schemas/send-message.schema.js'
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe.js'
import { PaginationSchema, type TPaginationZodValDto } from '../../common/validators/pagination.schema.js'
import { GET_MESSAGES_PAGINATED_FIELDS } from './enums/pagination.enums.js'
import { formattedResponse } from '../../utils/formatters/responses.formatter.js'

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
  async getMessages(
    @Param('id', ParseUUIDPipe) id: string,
    @Query(new ZodValidationPipe(PaginationSchema(GET_MESSAGES_PAGINATED_FIELDS, GET_MESSAGES_PAGINATED_FIELDS[3])))
    query: TPaginationZodValDto
  ) {
    return formattedResponse({
      paginatedMessages: await this.conversationsService.getMessages(id, query)
    })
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
