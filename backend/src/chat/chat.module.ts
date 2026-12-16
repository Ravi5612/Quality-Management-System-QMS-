import { Module } from '@nestjs/common';
import { SopService } from '../sop/sop.service';
import { ChatController } from './chat.controller';

@Module({
  controllers: [ChatController],
  providers: [SopService],
})
export class ChatModule {}
