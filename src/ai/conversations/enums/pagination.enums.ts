export enum TGetMessagesPaginateFields {
  CONVERSATION_ID = 'conversationId',
  ROLE = 'role',
  CONTENT = 'content',
  CREATED_AT = 'createdAt'
}

export const GET_MESSAGES_PAGINATED_FIELDS = [
  TGetMessagesPaginateFields.CONVERSATION_ID,
  TGetMessagesPaginateFields.ROLE,
  TGetMessagesPaginateFields.CONTENT,
  TGetMessagesPaginateFields.CREATED_AT
] as const
