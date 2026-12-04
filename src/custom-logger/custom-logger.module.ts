import { Module } from '@nestjs/common'
import { CustomLoggerService } from './custom-logger.service.js'

@Module({
  providers: [CustomLoggerService],
  exports: [CustomLoggerService]
})
export class CustomLoggerModule {}
