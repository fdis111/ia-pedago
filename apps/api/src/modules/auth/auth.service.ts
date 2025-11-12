import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly config: ConfigService) {}

  async register(dto: RegisterDto) {
    const passwordHash = this.hashPassword(dto.password);
    const user = await this.prisma.users.create({
      data: {
        tenant_id: dto.tenantId,
        email: dto.email,
        hash: passwordHash,
        first_name: dto.firstName,
        last_name: dto.lastName,
        role: 'formateur'
      }
    });
    return this.buildToken(user.id, dto.tenantId, user.role);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.users.findUnique({ where: { email: dto.email } });
    if (!user || !this.verifyPassword(dto.password, user.hash)) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.buildToken(user.id, user.tenant_id, user.role);
  }

  private buildToken(userId: string, tenantId: string, role: string) {
    const secret = this.config.get<string>('JWT_SECRET', 'secret');
    const token = jwt.sign({ sub: userId, tenantId, role }, secret, { expiresIn: '12h' });
    return { token };
  }

  private hashPassword(password: string) {
    return crypto.createHash('sha256').update(password).digest('hex');
  }

  private verifyPassword(password: string, hash: string) {
    return this.hashPassword(password) === hash;
  }
}
