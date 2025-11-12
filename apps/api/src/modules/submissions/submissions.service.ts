import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class SubmissionsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId: string) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.submissions.findMany({
      where: {
        activity: {
          module: {
            course: {
              tenant_id: tenantId
            }
          }
        }
      },
      include: { grades: true }
    });
  }

  async create(tenantId: string, userId: string, body: { activityId: string; payload: Record<string, unknown> }) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.submissions.create({
      data: {
        activity_id: body.activityId,
        user_id: userId,
        payload: body.payload,
        created_at: new Date()
      }
    });
  }
}
