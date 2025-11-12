import { Body, Controller, Get, Post } from '@nestjs/common';
import { TenantsService } from './tenants.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('tenants')
@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Roles('admin')
  @Post()
  create(@Body() body: { name: string; region: string }) {
    return this.tenantsService.create(body);
  }

  @Roles('admin')
  @Get()
  findAll() {
    return this.tenantsService.findAll();
  }
}
