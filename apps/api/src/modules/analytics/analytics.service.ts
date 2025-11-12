import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async getLearnerAnalytics(tenantId: string) {
    await this.prisma.setTenant(tenantId);
    const submissions = await this.prisma.submissions.count({
      where: {
        activity: {
          module: {
            course: {
              tenant_id: tenantId
            }
          }
        }
      }
    });
    const grades = await this.prisma.grades.count({
      where: {
        submission: {
          activity: {
            module: {
              course: {
                tenant_id: tenantId
              }
            }
          }
        }
      }
    });
    const riskAlerts = await this.prisma.alerts.count({ where: { tenant_id: tenantId, severity: 'haute' } });
    return {
      submissions,
      grades,
      riskAlerts
    };
  }
}
