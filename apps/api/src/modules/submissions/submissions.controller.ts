import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { SubmissionsService } from './submissions.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('submissions')
@Controller('submissions')
export class SubmissionsController {
  constructor(private readonly submissionsService: SubmissionsService) {}

  @Roles('formateur', 'pedagogie', 'admin')
  @Get()
  list(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.submissionsService.list(tenantId);
  }

  @Roles('apprenant')
  @Post()
  create(@Req() req: any, @Body() body: { activityId: string; payload: Record<string, unknown> }) {
    const tenantId = getTenantId(req);
    return this.submissionsService.create(tenantId, req.user.sub, body);
  }
}
