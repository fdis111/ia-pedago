import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { GradesService } from './grades.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('grades')
@Controller('grades')
export class GradesController {
  constructor(private readonly gradesService: GradesService) {}

  @Roles('formateur', 'pedagogie', 'admin')
  @Get()
  list(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.gradesService.list(tenantId);
  }

  @Roles('formateur', 'pedagogie')
  @Post()
  create(
    @Req() req: any,
    @Body() body: { submissionId: string; score: number; feedback: string; aiAssisted?: boolean }
  ) {
    const tenantId = getTenantId(req);
    return this.gradesService.create(tenantId, body);
  }
}
