import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class TenantsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: { name: string; region: string }) {
    return this.prisma.tenants.create({ data });
  }

  findAll() {
    return this.prisma.tenants.findMany();
  }
}
