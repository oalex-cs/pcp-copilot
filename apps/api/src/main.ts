import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { Logger } from "@nestjs/common";
import { AppModule } from "./app.module";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  // CORS restrito à origem do frontend (ARCHITECTURE.md, seção 10).
  const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";
  app.enableCors({ origin: webOrigin });

  const port = Number(process.env.PORT ?? 3001);
  // Bind em 0.0.0.0 para funcionar em containers/PaaS (ex.: Railway).
  await app.listen(port, "0.0.0.0");

  new Logger("Bootstrap").log(
    `API no ar na porta ${port} (CORS: ${webOrigin})`,
  );
}

void bootstrap();
