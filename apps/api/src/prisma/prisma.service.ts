import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

/**
 * Encapsula o PrismaClient e o ciclo de vida da conexão.
 *
 * A conexão NÃO é aberta de forma ansiosa na inicialização: o Prisma conecta
 * de forma preguiçosa na primeira query. Isso garante que a aplicação sempre
 * suba — mesmo com o banco indisponível — permitindo que o endpoint /health
 * reporte o banco como "down" (503) em vez de impedir o boot do processo.
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
