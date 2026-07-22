import { HealthService } from "./health.service";
import type { PrismaService } from "../prisma/prisma.service";

describe("HealthService", () => {
  it("retorna status ok e db up quando o banco responde", async () => {
    const prisma = {
      $queryRaw: jest.fn().mockResolvedValue([{ "?column?": 1 }]),
    } as unknown as PrismaService;

    const service = new HealthService(prisma);
    const result = await service.check();

    expect(result.status).toBe("ok");
    expect(result.db).toBe("up");
    expect(typeof result.timestamp).toBe("string");
  });

  it("retorna status error e db down quando o banco falha", async () => {
    const prisma = {
      $queryRaw: jest.fn().mockRejectedValue(new Error("connection refused")),
    } as unknown as PrismaService;

    const service = new HealthService(prisma);
    const result = await service.check();

    expect(result.status).toBe("error");
    expect(result.db).toBe("down");
    expect(typeof result.timestamp).toBe("string");
  });
});
