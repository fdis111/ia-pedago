import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class CohortsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(tenantId: string) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.cohorts.findMany({ where: { tenant_id: tenantId }, include: { enrollments: true } });
  }

  async create(tenantId: string, data: { name: string; startDate: string; endDate: string }) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.cohorts.create({
      data: {
        tenant_id: tenantId,
        name: data.name,
        start_date: new Date(data.startDate),
        end_date: new Date(data.endDate)
      }
    });
  }
}
