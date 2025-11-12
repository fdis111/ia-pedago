import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Roles('admin')
  @Get()
  findAll(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.usersService.findAll(tenantId);
  }

  @Roles('admin')
  @Post()
  create(@Req() req: any, @Body() body: { email: string; role: string; firstName: string; lastName: string }) {
    const tenantId = getTenantId(req);
    return this.usersService.create(tenantId, body);
  }

  @Roles('admin')
  @Patch(':id')
  update(@Req() req: any, @Param('id') id: string, @Body() body: Partial<{ role: string }>) {
    const tenantId = getTenantId(req);
    return this.usersService.update(tenantId, id, body);
  }

  @Roles('admin')
  @Delete(':id')
  remove(@Req() req: any, @Param('id') id: string) {
    const tenantId = getTenantId(req);
    return this.usersService.remove(tenantId, id);
  }
}
