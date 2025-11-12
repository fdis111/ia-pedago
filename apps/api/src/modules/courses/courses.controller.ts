import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('courses')
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Roles('formateur', 'pedagogie', 'admin')
  @Get()
  findAll(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.coursesService.findAll(tenantId);
  }

  @Roles('formateur', 'pedagogie')
  @Post()
  create(@Req() req: any, @Body() body: { title: string; summary: string }) {
    const tenantId = getTenantId(req);
    return this.coursesService.create(tenantId, body);
  }
}
