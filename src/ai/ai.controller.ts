import { Controller, Get, Query } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) { }

  // http://localhost:3000/ai/chat?query=%E6%B8%85%E8%92%B8%E9%B1%BC%E6%80%8E%E4%B9%88%E5%81%9A
  @Get('chat')
  async chat(@Query('query') query: string) {
    const answer = await this.aiService.runChain(query);
    return { answer };
  }
}