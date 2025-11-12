import { Controller, Get, Req } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('analytics')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Roles('pedagogie', 'admin', 'formateur')
  @Get('learner')
  getLearnerAnalytics(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.analyticsService.getLearnerAnalytics(tenantId);
  }
}
