import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('alerts')
@Controller('alerts')
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @Roles('formateur', 'pedagogie', 'admin')
  @Get()
  list(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.alertsService.list(tenantId);
  }

  @Roles('admin', 'pedagogie')
  @Post()
  create(@Req() req: any, @Body() body: { severity: string; kind: string; details: Record<string, unknown> }) {
    const tenantId = getTenantId(req);
    return this.alertsService.create(tenantId, body);
  }
}
