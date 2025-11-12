import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class AlertsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId: string) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.alerts.findMany({ where: { tenant_id: tenantId }, orderBy: { created_at: 'desc' } });
  }

  async create(tenantId: string, body: { severity: string; kind: string; details: Record<string, unknown> }) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.alerts.create({
      data: {
        tenant_id: tenantId,
        severity: body.severity,
        kind: body.kind,
        details: body.details,
        subject_id: null
      }
    });
  }
}
