import {
  Injectable,
  Logger,
  OnModuleInit,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import type { AuthUser, LoginResponse } from "@factory-copilot/shared";
import { PrismaService } from "../prisma/prisma.service";

const SALT_ROUNDS = 10;

@Injectable()
export class AuthService implements OnModuleInit {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  /**
   * Provisiona (ou atualiza) o usuário administrador a partir das variáveis de
   * ambiente, de forma idempotente. Executa no boot para garantir que sempre
   * exista um login válido no ambiente. Uma falha aqui não derruba a aplicação.
   */
  async onModuleInit(): Promise<void> {
    const email = process.env.SEED_ADMIN_EMAIL;
    const password = process.env.SEED_ADMIN_PASSWORD;

    if (!email || !password) {
      this.logger.warn(
        "SEED_ADMIN_EMAIL/SEED_ADMIN_PASSWORD não definidos — nenhum usuário administrador foi provisionado.",
      );
      return;
    }

    try {
      const existing = await this.prisma.user.findUnique({ where: { email } });
      if (!existing) {
        await this.prisma.user.create({
          data: { email, passwordHash: await bcrypt.hash(password, SALT_ROUNDS) },
        });
        this.logger.log(`Usuário administrador criado: ${email}`);
      } else if (!(await bcrypt.compare(password, existing.passwordHash))) {
        // Permite rotacionar a senha via variável de ambiente.
        await this.prisma.user.update({
          where: { email },
          data: { passwordHash: await bcrypt.hash(password, SALT_ROUNDS) },
        });
        this.logger.log(`Senha do administrador atualizada: ${email}`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Não foi possível provisionar o administrador: ${message}`);
    }
  }

  /** Valida as credenciais e emite um JWT. */
  async login(email: string, password: string): Promise<LoginResponse> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new UnauthorizedException("Credenciais inválidas.");
    }

    const authUser: AuthUser = { id: user.id, email: user.email };
    const accessToken = await this.jwt.signAsync({
      sub: user.id,
      email: user.email,
    });

    return { accessToken, user: authUser };
  }
}
