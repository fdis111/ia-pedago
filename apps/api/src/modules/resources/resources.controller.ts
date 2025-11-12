import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { ResourcesService } from './resources.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('resources')
@Controller('resources')
export class ResourcesController {
  constructor(private readonly resourcesService: ResourcesService) {}

  @Roles('formateur', 'pedagogie', 'admin')
  @Get()
  list(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.resourcesService.list(tenantId);
  }

  @Roles('formateur', 'pedagogie', 'admin')
  @Post()
  create(@Req() req: any, @Body() body: { title: string; url: string; kind: string }) {
    const tenantId = getTenantId(req);
    return this.resourcesService.create(tenantId, req.user.sub, body);
  }
}
