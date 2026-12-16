import { Body, Controller, Get, Post } from '@nestjs/common';
import { SopService } from '../sop/sop.service';
import type { ChatRequestDto } from '../sop/sop.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly sopService: SopService) {}

  @Get('scenarios')
  getScenarios() {
    return { scenarios: this.sopService.getScenarios() };
  }

  @Post()
  async chat(@Body() body: ChatRequestDto) {
    return this.sopService.generateGuidanceAndTemplate(body);
  }
}
