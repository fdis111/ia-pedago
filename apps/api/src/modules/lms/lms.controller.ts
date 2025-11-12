import { Body, Controller, Param, Post, Req } from '@nestjs/common';
import { LmsService } from './lms.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('lms')
@Controller('lms')
export class LmsController {
  constructor(private readonly lmsService: LmsService) {}

  @Roles('admin')
  @Post('moodle/:action')
  dispatch(@Param('action') action: string, @Req() req: any, @Body() body: Record<string, unknown>) {
    const tenantId = getTenantId(req);
    return this.lmsService.dispatch('moodle', action, tenantId, body);
  }
}
