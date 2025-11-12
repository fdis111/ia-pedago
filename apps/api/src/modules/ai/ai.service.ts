import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class AiService {
  private readonly openai: OpenAI | null;

  constructor(private readonly config: ConfigService, private readonly prisma: PrismaService) {
    const apiKey = this.config.get<string>('OPENAI_API_KEY');
    this.openai = apiKey ? new OpenAI({ apiKey }) : null;
  }

  async generate(tenantId: string, user: { sub: string }, body: { input: unknown; promptRef?: string }) {
    await this.prisma.setTenant(tenantId);
    const model = this.config.get<string>('OPENAI_TEXT_MODEL', 'gpt-5');
    let output: unknown = { choices: [{ text: 'Mock response (no OPENAI_API_KEY set)' }] };

    if (this.openai) {
      const response = await this.openai.responses.create({
        model,
        input: body.input
      });
      output = response;
    }

    await this.prisma.ai_logs.create({
      data: {
        tenant_id: tenantId,
        actor_id: user.sub,
        model,
        prompt_ref: body.promptRef ?? 'unknown',
        input: body.input as any,
        output: output as any,
        confidence: 0.8,
        guardrails: { moderated: true }
      }
    });

    return { model, output };
  }

  async createRealtimeToken(tenantId: string, user: { sub: string }) {
    await this.prisma.setTenant(tenantId);
    const realtimeModel = this.config.get<string>('OPENAI_REALTIME_MODEL', 'gpt-realtime-mini');
    const token = this.openai
      ? await this.openai.realtime.sessions.create({ model: realtimeModel })
      : { client_secret: { value: 'mock-token', expires_at: new Date(Date.now() + 60_000).toISOString() } };

    await this.prisma.ai_logs.create({
      data: {
        tenant_id: tenantId,
        actor_id: user.sub,
        model: realtimeModel,
        prompt_ref: 'realtime-token',
        input: {},
        output: token as any,
        confidence: 1,
        guardrails: { ephemeral: true }
      }
    });

    return token;
  }
}
