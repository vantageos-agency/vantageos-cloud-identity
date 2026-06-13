import { describe, expect, it } from "vitest";
import {
  workspaceSchema,
  workspaceMemberSchema,
  workspaceRoleSchema,
  tenantContextSchema,
} from "../src/schemas.js";

describe("workspaceRoleSchema", () => {
  it("parses valid roles", () => {
    expect(workspaceRoleSchema.parse("Admin")).toBe("Admin");
    expect(workspaceRoleSchema.parse("Editor")).toBe("Editor");
    expect(workspaceRoleSchema.parse("Viewer")).toBe("Viewer");
  });

  it("rejects invalid roles", () => {
    expect(() => workspaceRoleSchema.parse("Owner")).toThrow();
    expect(() => workspaceRoleSchema.parse("")).toThrow();
    expect(() => workspaceRoleSchema.parse(null)).toThrow();
  });
});

describe("workspaceSchema", () => {
  const valid = {
    id: "ws_01",
    name: "Acme Corp",
    slug: "acme-corp",
    createdAt: "2026-01-01T00:00:00Z",
    ownerId: "user_01",
  };

  it("parses a valid workspace", () => {
    const result = workspaceSchema.parse(valid);
    expect(result.id).toBe("ws_01");
    expect(result.slug).toBe("acme-corp");
  });

  it("rejects missing required field id", () => {
    const { id: _id, ...without } = valid;
    expect(() => workspaceSchema.parse(without)).toThrow();
  });

  it("rejects missing required field name", () => {
    const { name: _name, ...without } = valid;
    expect(() => workspaceSchema.parse(without)).toThrow();
  });

  it("rejects missing required field slug", () => {
    const { slug: _slug, ...without } = valid;
    expect(() => workspaceSchema.parse(without)).toThrow();
  });

  it("rejects wrong type for name (number instead of string)", () => {
    expect(() => workspaceSchema.parse({ ...valid, name: 42 })).toThrow();
  });
});

describe("workspaceMemberSchema", () => {
  const valid = {
    workspaceId: "ws_01",
    userId: "user_02",
    role: "Editor",
  };

  it("parses a valid member", () => {
    const result = workspaceMemberSchema.parse(valid);
    expect(result.role).toBe("Editor");
  });

  it("rejects missing workspaceId", () => {
    const { workspaceId: _wid, ...without } = valid;
    expect(() => workspaceMemberSchema.parse(without)).toThrow();
  });

  it("rejects invalid role", () => {
    expect(() =>
      workspaceMemberSchema.parse({ ...valid, role: "SuperAdmin" }),
    ).toThrow();
  });
});

describe("tenantContextSchema", () => {
  const valid = {
    workspaceId: "ws_01",
    userId: "user_01",
    role: "Admin",
    tenantId: "tenant_01",
  };

  it("parses a valid tenant context", () => {
    const result = tenantContextSchema.parse(valid);
    expect(result.tenantId).toBe("tenant_01");
  });

  it("rejects missing tenantId", () => {
    const { tenantId: _tid, ...without } = valid;
    expect(() => tenantContextSchema.parse(without)).toThrow();
  });

  it("rejects wrong type for userId", () => {
    expect(() =>
      tenantContextSchema.parse({ ...valid, userId: 123 }),
    ).toThrow();
  });
});
