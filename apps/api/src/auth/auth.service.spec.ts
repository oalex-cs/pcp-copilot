import { UnauthorizedException } from "@nestjs/common";
import type { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { AuthService } from "./auth.service";
import type { PrismaService } from "../prisma/prisma.service";

interface UserRow {
  id: string;
  email: string;
  passwordHash: string;
}

function prismaWith(
  user: UserRow | null,
  onCreate?: (data: { email: string; passwordHash: string }) => void,
): PrismaService {
  return {
    user: {
      findUnique: jest.fn().mockResolvedValue(user),
      create: jest.fn().mockImplementation(
        (args: { data: { email: string; passwordHash: string } }) => {
          onCreate?.(args.data);
          return Promise.resolve({ id: "new", ...args.data });
        },
      ),
      update: jest.fn().mockResolvedValue(user),
    },
  } as unknown as PrismaService;
}

const jwt = {
  signAsync: jest.fn().mockResolvedValue("signed.jwt.token"),
} as unknown as JwtService;

describe("AuthService", () => {
  it("emite um token para credenciais válidas", async () => {
    const passwordHash = await bcrypt.hash("secret", 10);
    const service = new AuthService(
      prismaWith({ id: "u1", email: "a@b.com", passwordHash }),
      jwt,
    );

    const result = await service.login("a@b.com", "secret");

    expect(result.accessToken).toBe("signed.jwt.token");
    expect(result.user).toEqual({ id: "u1", email: "a@b.com" });
  });

  it("rejeita quando o usuário não existe", async () => {
    const service = new AuthService(prismaWith(null), jwt);
    await expect(service.login("x@y.com", "secret")).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it("rejeita quando a senha está incorreta", async () => {
    const passwordHash = await bcrypt.hash("secret", 10);
    const service = new AuthService(
      prismaWith({ id: "u1", email: "a@b.com", passwordHash }),
      jwt,
    );
    await expect(service.login("a@b.com", "errada")).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it("provisiona o admin com a senha em hash (nunca em texto puro)", async () => {
    let created: { email: string; passwordHash: string } | undefined;
    const service = new AuthService(
      prismaWith(null, (data) => {
        created = data;
      }),
      jwt,
    );

    process.env.SEED_ADMIN_EMAIL = "admin@b.com";
    process.env.SEED_ADMIN_PASSWORD = "s3nha-forte";
    await service.onModuleInit();

    expect(created).toBeDefined();
    expect(created?.passwordHash).not.toBe("s3nha-forte");
    expect(await bcrypt.compare("s3nha-forte", created!.passwordHash)).toBe(true);
  });
});
