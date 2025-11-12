import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { createHash } from 'crypto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(tenantId: string) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.users.findMany({ where: { tenant_id: tenantId } });
  }

  async create(tenantId: string, data: { email: string; role: string; firstName: string; lastName: string }) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.users.create({
      data: {
        tenant_id: tenantId,
        email: data.email,
        role: data.role,
        first_name: data.firstName,
        last_name: data.lastName,
        hash: createHash('sha256').update('temporary').digest('hex')
      }
    });
  }

  async update(tenantId: string, id: string, data: Partial<{ role: string }>) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.users.update({ where: { id }, data: { role: data.role } });
  }

  async remove(tenantId: string, id: string) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.users.delete({ where: { id } });
  }
}
