// Garante um segredo para o JwtModule antes de instanciar a aplicação de teste.
process.env.JWT_SECRET = process.env.JWT_SECRET ?? "test-secret-e2e";

import type { INestApplication } from "@nestjs/common";
import { ValidationPipe } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { JwtService } from "@nestjs/jwt";
import request from "supertest";
import { AppModule } from "../src/app.module";

/**
 * Testa o contrato de autenticação sem depender de banco:
 * - a rota protegida rejeita sem token (401) e aceita com token válido (200);
 * - a validação de entrada rejeita corpo inválido (400).
 * O login com credenciais reais é coberto por unit test e pela validação em runtime.
 */
describe("Auth (e2e)", () => {
  let app: INestApplication;
  let jwt: JwtService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
    jwt = app.get(JwtService);
  });

  afterAll(async () => {
    await app.close();
  });

  it("GET /auth/me sem token → 401", async () => {
    await request(app.getHttpServer()).get("/auth/me").expect(401);
  });

  it("GET /auth/me com token válido → 200 e retorna o usuário", async () => {
    const token = await jwt.signAsync({ sub: "u1", email: "admin@b.com" });
    const res = await request(app.getHttpServer())
      .get("/auth/me")
      .set("Authorization", `Bearer ${token}`)
      .expect(200);
    expect(res.body).toEqual({ id: "u1", email: "admin@b.com" });
  });

  it("POST /auth/login com corpo inválido → 400", async () => {
    await request(app.getHttpServer())
      .post("/auth/login")
      .send({ email: "nao-e-email", password: "" })
      .expect(400);
  });
});
