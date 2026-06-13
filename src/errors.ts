/**
 * Payload for a ScopeViolationError — describes the cross-tenant access attempt.
 */
export interface ScopeViolationPayload {
  requestedTenantId: string;
  contextTenantId: string;
  reason: string;
}

/**
 * ScopeViolationError — thrown when a request attempts to access a tenant scope
 * that does not match the authenticated TenantContext.
 *
 * Discriminated by `code === "SCOPE_VIOLATION"` for safe cross-boundary catch handling.
 */
export class ScopeViolationError extends Error {
  readonly code = "SCOPE_VIOLATION" as const;
  readonly requestedTenantId: string;
  readonly contextTenantId: string;
  readonly reason: string;

  constructor(payload: ScopeViolationPayload) {
    super(
      `Scope violation: requested tenant "${payload.requestedTenantId}" does not match context tenant "${payload.contextTenantId}". Reason: ${payload.reason}`,
    );
    this.name = "ScopeViolationError";
    this.requestedTenantId = payload.requestedTenantId;
    this.contextTenantId = payload.contextTenantId;
    this.reason = payload.reason;

    // Maintain proper prototype chain in transpiled environments
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
