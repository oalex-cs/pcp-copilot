import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import type { HealthStatus } from "@factory-copilot/shared";
import { HealthService } from "./health.service";

@Controller("health")
export class HealthController {
  constructor(private readonly health: HealthService) {}

  /**
   * GET /health
   * Retorna 200 quando o banco responde; 503 (mantendo o corpo HealthStatus)
   * quando o banco está indisponível.
   */
  @Get()
  async check(): Promise<HealthStatus> {
    const result = await this.health.check();

    if (result.db !== "up") {
      throw new ServiceUnavailableException(result);
    }

    return result;
  }
}
