import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import type { AuthUser } from "@factory-copilot/shared";

interface JwtPayload {
  sub: string;
  email: string;
}

interface RequestWithUser {
  headers: Record<string, string | undefined>;
  user?: AuthUser;
}

/**
 * Protege rotas exigindo um JWT válido no header `Authorization: Bearer <token>`.
 * Anexa o usuário decodificado em `request.user`.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const header = request.headers["authorization"];

    if (!header || !header.startsWith("Bearer ")) {
      throw new UnauthorizedException("Token ausente.");
    }

    const token = header.slice("Bearer ".length);
    try {
      const payload = await this.jwt.verifyAsync<JwtPayload>(token);
      request.user = { id: payload.sub, email: payload.email };
      return true;
    } catch {
      throw new UnauthorizedException("Token inválido ou expirado.");
    }
  }
}
