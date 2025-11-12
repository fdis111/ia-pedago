import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class WebhooksService {
  private readonly logger = new Logger(WebhooksService.name);

  async process(event: string, payload: Record<string, unknown>) {
    this.logger.log(`Webhook ${event} received: ${JSON.stringify(payload)}`);
  }
}
