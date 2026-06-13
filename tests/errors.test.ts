import { describe, expect, it } from "vitest";
import { ScopeViolationError } from "../src/errors.js";

describe("ScopeViolationError", () => {
  const payload = {
    requestedTenantId: "tenant_02",
    contextTenantId: "tenant_01",
    reason: "Cross-tenant access denied",
  };

  it("is instanceof Error", () => {
    const err = new ScopeViolationError(payload);
    expect(err).toBeInstanceOf(Error);
  });

  it("is instanceof ScopeViolationError", () => {
    const err = new ScopeViolationError(payload);
    expect(err).toBeInstanceOf(ScopeViolationError);
  });

  it("has code === SCOPE_VIOLATION", () => {
    const err = new ScopeViolationError(payload);
    expect(err.code).toBe("SCOPE_VIOLATION");
  });

  it("carries the structured payload", () => {
    const err = new ScopeViolationError(payload);
    expect(err.requestedTenantId).toBe("tenant_02");
    expect(err.contextTenantId).toBe("tenant_01");
    expect(err.reason).toBe("Cross-tenant access denied");
  });

  it("has a meaningful message", () => {
    const err = new ScopeViolationError(payload);
    expect(err.message).toContain("tenant_02");
  });

  it("sets the error name", () => {
    const err = new ScopeViolationError(payload);
    expect(err.name).toBe("ScopeViolationError");
  });

  it("can be thrown and caught", () => {
    expect(() => {
      throw new ScopeViolationError(payload);
    }).toThrow(ScopeViolationError);
  });

  it("can be caught as Error", () => {
    expect(() => {
      throw new ScopeViolationError(payload);
    }).toThrow(Error);
  });
});
