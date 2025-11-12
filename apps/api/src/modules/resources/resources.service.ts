import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ResourcesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId: string) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.resources.findMany({ where: { tenant_id: tenantId } });
  }

  async create(tenantId: string, ownerId: string, body: { title: string; url: string; kind: string }) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.resources.create({
      data: {
        tenant_id: tenantId,
        owner_id: ownerId,
        title: body.title,
        url: body.url,
        kind: body.kind,
        metadata: {}
      }
    });
  }
}
