import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { CohortsService } from './cohorts.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('cohorts')
@Controller('cohorts')
export class CohortsController {
  constructor(private readonly cohortsService: CohortsService) {}

  @Roles('pedagogie', 'admin', 'formateur')
  @Get()
  findAll(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.cohortsService.findAll(tenantId);
  }

  @Roles('pedagogie', 'admin')
  @Post()
  create(
    @Req() req: any,
    @Body() body: { name: string; startDate: string; endDate: string }
  ) {
    const tenantId = getTenantId(req);
    return this.cohortsService.create(tenantId, body);
  }
}
