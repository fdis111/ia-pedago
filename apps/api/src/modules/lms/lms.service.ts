import { Injectable, NotImplementedException } from '@nestjs/common';

@Injectable()
export class LmsService {
  async dispatch(provider: 'moodle', action: string, tenantId: string, payload: Record<string, unknown>) {
    // Placeholder for LMS integration pipeline
    if (provider !== 'moodle') {
      throw new NotImplementedException('Provider not supported');
    }
    return { provider, action, tenantId, payload, status: 'queued' };
  }
}
