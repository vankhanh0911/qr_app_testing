import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import jwt from 'jsonwebtoken';
import type { Request } from 'express';
import { env } from '@qr-generator/config';

@Injectable()
export class NextAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractToken(request);
    if (!token) {
      throw new UnauthorizedException('Missing authentication token');
    }

    try {
      const decoded = jwt.verify(token, env.NEXTAUTH_SECRET) as { userId?: string; email?: string };
      request.user = {
        id: decoded.userId ?? decoded.email ?? 'anonymous',
        email: decoded.email
      } as any;
      return true;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  private extractToken(request: Request) {
    const header = request.headers['authorization'];
    if (header?.startsWith('Bearer ')) {
      return header.substring(7);
    }
    const cookie =
      request.cookies?.['next-auth.session-token'] ??
      request.cookies?.['__Secure-next-auth.session-token'];
    return cookie;
  }
}
