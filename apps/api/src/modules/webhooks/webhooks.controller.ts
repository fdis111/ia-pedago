import { Body, Controller, Param, Post } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { Public } from '../../common/decorators/public.decorator';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('webhooks')
@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Public()
  @Post(':event')
  async handle(@Param('event') event: string, @Body() payload: Record<string, unknown>) {
    await this.webhooksService.process(event, payload);
    return { status: 'accepted' };
  }
}
