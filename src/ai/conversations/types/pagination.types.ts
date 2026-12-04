import { TGetMessagesPaginateFields } from '../enums/pagination.enums.js'

export type TGetMessagesPaginateOrderByFields =
  TGetMessagesPaginateFields.CONVERSATION_ID | TGetMessagesPaginateFields.ROLE | TGetMessagesPaginateFields.CONTENT | TGetMessagesPaginateFields.CREATED_AT
