import { ForbiddenException } from '@nestjs/common';

export function getTenantId(req: { headers: Record<string, string | string[] | undefined> }): string {
  const header = req.headers['x-tenant-id'];
  const tenantId = Array.isArray(header) ? header[0] : header;
  if (!tenantId) {
    throw new ForbiddenException('Tenant header missing');
  }
  return tenantId;
}
