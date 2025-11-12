import { Body, Controller, Post, Req } from '@nestjs/common';
import { AiService } from './ai.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('ai')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Roles('formateur', 'pedagogie', 'admin')
  @Post('responses')
  generate(@Req() req: any, @Body() body: { input: unknown; promptRef?: string }) {
    const tenantId = getTenantId(req);
    return this.aiService.generate(tenantId, req.user, body);
  }

  @Roles('formateur', 'pedagogie', 'admin', 'apprenant')
  @Post('realtime/token')
  realtimeToken(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.aiService.createRealtimeToken(tenantId, req.user);
  }
}
