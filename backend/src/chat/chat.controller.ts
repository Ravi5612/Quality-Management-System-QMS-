import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import type { LobType } from '../sop/sop.data';
import { SopService } from '../sop/sop.service';
import type { ChatRequestDto } from '../sop/sop.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly sopService: SopService) {}

  @Get('scenarios')
  getScenarios(@Query('lob') lob?: LobType) {
    return { scenarios: this.sopService.getScenarios(lob) };
  }

  @Post()
  async chat(@Body() body: ChatRequestDto) {
    return this.sopService.generateGuidanceAndTemplate(body);
  }
}
