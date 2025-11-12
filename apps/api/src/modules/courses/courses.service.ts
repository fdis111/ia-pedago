import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(tenantId: string) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.courses.findMany({ where: { tenant_id: tenantId }, include: { modules: true } });
  }

  async create(tenantId: string, data: { title: string; summary: string }) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.courses.create({
      data: {
        tenant_id: tenantId,
        title: data.title,
        summary: data.summary,
        status: 'draft'
      }
    });
  }
}
