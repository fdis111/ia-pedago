import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  Reflector
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import { ROLES_KEY, Role } from '../decorators/roles.decorator';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly config: ConfigService, private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass()
    ]);
    if (isPublic) {
      return true;
    }

    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass()
    ]);

    const request = context.switchToHttp().getRequest();
    const auth = request.headers['authorization'];
    if (!auth) {
      throw new ForbiddenException('Missing authorization header');
    }
    const token = auth.replace('Bearer ', '');
    const secret = this.config.get<string>('JWT_SECRET', 'secret');
    const headerTenantRaw = request.headers['x-tenant-id'];
    const headerTenant = Array.isArray(headerTenantRaw) ? headerTenantRaw[0] : headerTenantRaw;
    try {
      const payload = jwt.verify(token, secret) as { role: Role; tenantId: string };
      request.user = payload;
      if (!headerTenant || headerTenant !== payload.tenantId) {
        throw new ForbiddenException('Tenant mismatch');
      }
      if (requiredRoles && !requiredRoles.includes(payload.role)) {
        throw new ForbiddenException('Insufficient role');
      }
      return true;
    } catch (error) {
      throw new ForbiddenException('Invalid token');
    }
  }
}
