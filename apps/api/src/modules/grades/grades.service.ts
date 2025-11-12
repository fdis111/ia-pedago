import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class GradesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenantId: string) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.grades.findMany({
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
  }

  async create(tenantId: string, body: { submissionId: string; score: number; feedback: string; aiAssisted?: boolean }) {
    await this.prisma.setTenant(tenantId);
    return this.prisma.grades.create({
      data: {
        submission_id: body.submissionId,
        rubric_id: null,
        score: body.score,
        feedback: body.feedback,
        ai_assisted: body.aiAssisted ?? true,
        human_validated: true,
        created_at: new Date()
      }
    });
  }
}
