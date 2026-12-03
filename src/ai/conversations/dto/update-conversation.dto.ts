import { PartialType } from '@nestjs/mapped-types'
import { TCreateConversationDto } from './create-conversation.dto.js'

export class UpdateConversationDto extends PartialType(TCreateConversationDto) {}
