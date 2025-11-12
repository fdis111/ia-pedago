import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class PrivacyService {
  constructor(private readonly prisma: PrismaService) {}

  async exportData(tenantId: string, userId: string) {
    await this.prisma.setTenant(tenantId);
    const submissions = await this.prisma.submissions.findMany({ where: { user_id: userId } });
    const grades = await this.prisma.grades.findMany({ where: { submission: { user_id: userId } } });
    return {
      tenantId,
      userId,
      submissions,
      grades
    };
  }
}
