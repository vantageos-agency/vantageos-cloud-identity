import { describe, expect, it } from "vitest";
import type {
  Workspace,
  WorkspaceMember,
  WorkspaceRole,
  TenantContext,
} from "../src/types.js";

describe("WorkspaceRole", () => {
  it("accepts valid role literals", () => {
    const admin: WorkspaceRole = "Admin";
    const editor: WorkspaceRole = "Editor";
    const viewer: WorkspaceRole = "Viewer";
    expect(admin).toBe("Admin");
    expect(editor).toBe("Editor");
    expect(viewer).toBe("Viewer");
  });

  it("covers all three role members", () => {
    const roles: WorkspaceRole[] = ["Admin", "Editor", "Viewer"];
    expect(roles).toHaveLength(3);
    expect(roles).toContain("Admin");
    expect(roles).toContain("Editor");
    expect(roles).toContain("Viewer");
  });
});

describe("Workspace", () => {
  it("accepts a valid Workspace object", () => {
    const ws: Workspace = {
      id: "ws_01",
      name: "Acme Corp",
      slug: "acme-corp",
      createdAt: new Date().toISOString(),
      ownerId: "user_01",
    };
    expect(ws.id).toBe("ws_01");
    expect(ws.slug).toBe("acme-corp");
    expect(ws.ownerId).toBe("user_01");
  });
});

describe("WorkspaceMember", () => {
  it("accepts a valid WorkspaceMember object", () => {
    const member: WorkspaceMember = {
      workspaceId: "ws_01",
      userId: "user_02",
      role: "Editor",
    };
    expect(member.role).toBe("Editor");
    expect(member.workspaceId).toBe("ws_01");
  });
});

describe("TenantContext", () => {
  it("accepts a valid TenantContext object", () => {
    const ctx: TenantContext = {
      workspaceId: "ws_01",
      userId: "user_01",
      role: "Admin",
      tenantId: "tenant_01",
    };
    expect(ctx.tenantId).toBe("tenant_01");
    expect(ctx.role).toBe("Admin");
  });
});
