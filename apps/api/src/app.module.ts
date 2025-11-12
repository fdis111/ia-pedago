import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './common/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { UsersModule } from './modules/users/users.module';
import { CoursesModule } from './modules/courses/courses.module';
import { AiModule } from './modules/ai/ai.module';
import { HealthModule } from './modules/health/health.module';
import { CohortsModule } from './modules/cohorts/cohorts.module';
import { SubmissionsModule } from './modules/submissions/submissions.module';
import { GradesModule } from './modules/grades/grades.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { AlertsModule } from './modules/alerts/alerts.module';
import { ResourcesModule } from './modules/resources/resources.module';
import { PrivacyModule } from './modules/privacy/privacy.module';
import { LmsModule } from './modules/lms/lms.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuard } from './common/guards/roles.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    TenantsModule,
    UsersModule,
    CoursesModule,
    AiModule,
    HealthModule,
    CohortsModule,
    SubmissionsModule,
    GradesModule,
    AnalyticsModule,
    AlertsModule,
    ResourcesModule,
    PrivacyModule,
    LmsModule,
    WebhooksModule
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: RolesGuard
    }
  ]
})
export class AppModule {}
