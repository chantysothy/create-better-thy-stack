import { describe, it } from "bun:test";

import { expectError, expectSuccess, runTRPCTest, type TestConfig } from "./test-utils";

describe("ASP.NET Core Backend", () => {
  describe("Valid ASP.NET Core Configurations", () => {
    it("should work with aspnet backend and SQLite database", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-sqlite",
        backend: "aspnet",
        runtime: "none",
        database: "sqlite",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        install: false,
      });

      expectSuccess(result);
    });

    it("should work with aspnet backend and PostgreSQL database", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-postgres",
        backend: "aspnet",
        runtime: "none",
        database: "postgres",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "docker",
        webDeploy: "none",
        serverDeploy: "none",
        install: false,
      });

      expectSuccess(result);
    });

    it("should work with aspnet backend and MySQL database", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-mysql",
        backend: "aspnet",
        runtime: "none",
        database: "mysql",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "docker",
        webDeploy: "none",
        serverDeploy: "none",
        install: false,
      });

      expectSuccess(result);
    });

    it("should work with aspnet backend and no database", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-no-db",
        backend: "aspnet",
        runtime: "none",
        database: "none",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        install: false,
      });

      expectSuccess(result);
    });

    it("should work with aspnet backend and Next.js frontend", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-nextjs",
        backend: "aspnet",
        runtime: "none",
        database: "sqlite",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["next"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        install: false,
      });

      expectSuccess(result);
    });

    it("should work with aspnet backend and Turborepo addon", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-turborepo",
        backend: "aspnet",
        runtime: "none",
        database: "sqlite",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["turborepo"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        install: false,
      });

      expectSuccess(result);
    });
  });

  describe("Invalid ASP.NET Core Configurations", () => {
    it("should fail aspnet with tRPC API", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-trpc-fail",
        backend: "aspnet",
        runtime: "none",
        database: "none",
        orm: "none",
        auth: "none",
        api: "trpc",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        expectError: true,
      });

      expectError(result, "ASP.NET Core backend is not compatible with trpc API");
    });

    it("should fail aspnet with oRPC API", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-orpc-fail",
        backend: "aspnet",
        runtime: "none",
        database: "none",
        orm: "none",
        auth: "none",
        api: "orpc",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        expectError: true,
      });

      expectError(result, "ASP.NET Core backend is not compatible with orpc API");
    });

    it("should fail aspnet with Drizzle ORM", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-drizzle-fail",
        backend: "aspnet",
        runtime: "none",
        database: "sqlite",
        orm: "drizzle",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        expectError: true,
      });

      expectError(result, "ASP.NET Core backend is not compatible with drizzle ORM");
    });

    it("should fail aspnet with Prisma ORM", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-prisma-fail",
        backend: "aspnet",
        runtime: "none",
        database: "sqlite",
        orm: "prisma",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        expectError: true,
      });

      expectError(result, "ASP.NET Core backend is not compatible with prisma ORM");
    });

    it("should fail aspnet with non-none runtime", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-bun-runtime-fail",
        backend: "aspnet",
        runtime: "bun",
        database: "none",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        expectError: true,
      });

      expectError(result, "ASP.NET Core backend uses .NET runtime");
    });

    it("should fail aspnet with node runtime", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-node-runtime-fail",
        backend: "aspnet",
        runtime: "node",
        database: "none",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        expectError: true,
      });

      expectError(result, "ASP.NET Core backend uses .NET runtime");
    });

    it("should fail aspnet with better-auth", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-betterauth-fail",
        backend: "aspnet",
        runtime: "none",
        database: "sqlite",
        orm: "none",
        auth: "better-auth",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        expectError: true,
      });

      expectError(result, "ASP.NET Core backend is not compatible with better-auth");
    });

    it("should fail aspnet with Cloudflare Workers deployment", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-cf-deploy-fail",
        backend: "aspnet",
        runtime: "none",
        database: "none",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "cloudflare",
        expectError: true,
      });

      expectError(
        result,
        "ASP.NET Core backend is not compatible with Cloudflare Workers deployment",
      );
    });

    it("should fail aspnet with MongoDB database", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-mongodb-fail",
        backend: "aspnet",
        runtime: "none",
        database: "mongodb",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "none",
        webDeploy: "none",
        serverDeploy: "none",
        expectError: true,
      });

      expectError(result, "ASP.NET Core backend has limited MongoDB support");
    });
  });

  describe("ASP.NET Core with Various Frontends", () => {
    const frontends = [
      "tanstack-router",
      "react-router",
      "next",
      "nuxt",
      "solid",
      "svelte",
    ] as const;

    for (const frontend of frontends) {
      it(`should work with aspnet backend and ${frontend} frontend`, async () => {
        const result = await runTRPCTest({
          projectName: `aspnet-${frontend}`,
          backend: "aspnet",
          runtime: "none",
          database: "sqlite",
          orm: "none",
          auth: "none",
          api: "none",
          frontend: [frontend],
          addons: ["none"],
          examples: ["none"],
          dbSetup: "none",
          webDeploy: "none",
          serverDeploy: "none",
          install: false,
        });

        expectSuccess(result);
      });
    }
  });

  describe("ASP.NET Core with Database Setup Options", () => {
    it("should work with aspnet and Docker database setup", async () => {
      const result = await runTRPCTest({
        projectName: "aspnet-docker-db",
        backend: "aspnet",
        runtime: "none",
        database: "postgres",
        orm: "none",
        auth: "none",
        api: "none",
        frontend: ["tanstack-router"],
        addons: ["none"],
        examples: ["none"],
        dbSetup: "docker",
        webDeploy: "none",
        serverDeploy: "none",
        install: false,
      });

      expectSuccess(result);
    });
  });
});
