import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { Logger, ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";

async function bootstrap(): Promise<void> {
  // Falha cedo: nunca subir a API de autenticação sem um segredo configurado.
  if (!process.env.JWT_SECRET) {
    throw new Error(
      "JWT_SECRET não definido. Configure um segredo forte e aleatório antes de iniciar a API.",
    );
  }

  const app = await NestFactory.create(AppModule);

  // CORS restrito à origem do frontend (ARCHITECTURE.md, seção 10).
  const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";
  app.enableCors({ origin: webOrigin });

  // Valida e sanitiza toda entrada externa (AGENTS.md).
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = Number(process.env.PORT ?? 3001);
  // Bind em 0.0.0.0 para funcionar em containers/PaaS (ex.: Render).
  await app.listen(port, "0.0.0.0");

  new Logger("Bootstrap").log(
    `API no ar na porta ${port} (CORS: ${webOrigin})`,
  );
}

void bootstrap();
