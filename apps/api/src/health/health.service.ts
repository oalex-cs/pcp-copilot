import { Injectable } from "@nestjs/common";
import type { HealthStatus } from "@factory-copilot/shared";
import { PrismaService } from "../prisma/prisma.service";

/**
 * Verifica a saúde do backend, incluindo a conexão com o banco.
 */
@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  async check(): Promise<HealthStatus> {
    const timestamp = new Date().toISOString();

    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: "ok", db: "up", timestamp };
    } catch {
      return { status: "error", db: "down", timestamp };
    }
  }
}
