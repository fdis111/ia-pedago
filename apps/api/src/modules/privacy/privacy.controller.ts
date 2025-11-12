import { Controller, Get, Req } from '@nestjs/common';
import { PrivacyService } from './privacy.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags } from '@nestjs/swagger';
import { getTenantId } from '../../common/utils/get-tenant-id';

@ApiTags('privacy')
@Controller('privacy')
export class PrivacyController {
  constructor(private readonly privacyService: PrivacyService) {}

  @Roles('apprenant', 'formateur', 'pedagogie', 'admin')
  @Get('export')
  exportData(@Req() req: any) {
    const tenantId = getTenantId(req);
    return this.privacyService.exportData(tenantId, req.user.sub);
  }
}
