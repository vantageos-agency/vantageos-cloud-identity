# Usage Guide — @vantageos/cloud-identity

This document shows illustrative usage patterns for the foundation types, schemas, and errors.
OAuth bridge helpers (`getEffectiveTenantId`, `resolveBearer`) land in B0-PR2.

## Import types

```typescript
import type { Workspace, WorkspaceMember, WorkspaceRole, TenantContext } from "@vantageos/cloud-identity";
```

## Parse a workspace payload with Zod

```typescript
import { workspaceSchema } from "@vantageos/cloud-identity";

const raw = await fetchWorkspaceFromAPI(); // unknown shape

// Throws ZodError if invalid — let it propagate to your error boundary
const workspace = workspaceSchema.parse(raw);

console.log(workspace.id);    // string, validated
console.log(workspace.slug);  // string, validated
```

## Safe parse with error handling

```typescript
import { workspaceSchema } from "@vantageos/cloud-identity";

const result = workspaceSchema.safeParse(raw);

if (!result.success) {
  console.error("Invalid workspace payload:", result.error.issues);
  return;
}

const workspace = result.data;
```

## Throw ScopeViolationError on cross-tenant access

```typescript
import { ScopeViolationError } from "@vantageos/cloud-identity";
import type { TenantContext } from "@vantageos/cloud-identity";

function assertSameTenant(ctx: TenantContext, requestedTenantId: string): void {
  if (ctx.tenantId !== requestedTenantId) {
    throw new ScopeViolationError({
      requestedTenantId,
      contextTenantId: ctx.tenantId,
      reason: "Cross-tenant data access is not permitted",
    });
  }
}

// Catch and discriminate safely
try {
  assertSameTenant(currentContext, incomingTenantId);
} catch (err) {
  if (err instanceof ScopeViolationError && err.code === "SCOPE_VIOLATION") {
    // typed access to payload
    console.error(`Tenant mismatch: ${err.requestedTenantId} vs ${err.contextTenantId}`);
    return { error: "forbidden" };
  }
  throw err; // re-throw unknown errors
}
```

## Validate a TenantContext at a service boundary

```typescript
import { tenantContextSchema } from "@vantageos/cloud-identity";

// Validate at API entry point before processing
const ctx = tenantContextSchema.parse(req.auth);

// ctx is fully typed as TenantContext
console.log(ctx.role);     // "Admin" | "Editor" | "Viewer"
console.log(ctx.tenantId); // string
```
