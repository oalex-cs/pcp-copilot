import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { AuthUser } from "@factory-copilot/shared";

/** Extrai o usuário autenticado (anexado pelo JwtAuthGuard) do request. */
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthUser | undefined => {
    const request = context
      .switchToHttp()
      .getRequest<{ user?: AuthUser }>();
    return request.user;
  },
);
