import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { AppModule } from "../src/app.module";

/**
 * Testa o contrato do endpoint /health de forma independente do ambiente:
 * - se o banco está disponível  -> 200 + { status: "ok",    db: "up" }
 * - se o banco está indisponível -> 503 + { status: "error", db: "down" }
 * Em ambos os casos o corpo deve seguir o formato HealthStatus.
 */
describe("Health (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("GET /health responde no formato HealthStatus", async () => {
    const res = await request(app.getHttpServer()).get("/health");

    expect([200, 503]).toContain(res.status);
    expect(res.body).toHaveProperty("status");
    expect(res.body).toHaveProperty("db");
    expect(res.body).toHaveProperty("timestamp");

    if (res.status === 200) {
      expect(res.body.status).toBe("ok");
      expect(res.body.db).toBe("up");
    } else {
      expect(res.body.status).toBe("error");
      expect(res.body.db).toBe("down");
    }
  });
});
