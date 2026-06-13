# @vantageos/cloud-identity

[![npm version](https://img.shields.io/npm/v/@vantageos/cloud-identity)](https://www.npmjs.com/package/@vantageos/cloud-identity)

Foundation tenancy package for VantageOS Cloud products. Provides TypeScript interfaces, Zod validation schemas, and `ScopeViolationError` for cross-tenant scope enforcement.

Consumed by: Omega VR, Theta VCRM, Iota GPTPU, Gamma MCP Apps.

## Install

```bash
npm install @vantageos/cloud-identity zod
```

`zod` is a peer dependency (>=3.22.0 required).

## API

| Export | Kind | Description |
|---|---|---|
| `WorkspaceRole` | Type | Literal union `"Admin" \| "Editor" \| "Viewer"` |
| `Workspace` | Interface | Top-level tenancy unit (id, name, slug, createdAt, ownerId) |
| `WorkspaceMember` | Interface | User-workspace association with role |
| `TenantContext` | Interface | Resolved tenant identity for request scope |
| `workspaceRoleSchema` | Zod schema | Validates `WorkspaceRole` |
| `workspaceSchema` | Zod schema | Validates `Workspace` |
| `workspaceMemberSchema` | Zod schema | Validates `WorkspaceMember` |
| `tenantContextSchema` | Zod schema | Validates `TenantContext` |
| `ScopeViolationError` | Error class | Thrown on cross-tenant access; `code: "SCOPE_VIOLATION"` |
| `ScopeViolationPayload` | Interface | Payload type for `ScopeViolationError` constructor |

## Quick example

```typescript
import { workspaceSchema, ScopeViolationError } from "@vantageos/cloud-identity";
import type { TenantContext } from "@vantageos/cloud-identity";

const workspace = workspaceSchema.parse(rawPayload);

function assertSameTenant(ctx: TenantContext, requestedTenantId: string) {
  if (ctx.tenantId !== requestedTenantId) {
    throw new ScopeViolationError({
      requestedTenantId,
      contextTenantId: ctx.tenantId,
      reason: "Cross-tenant data access denied",
    });
  }
}
```

See [USAGE.md](./USAGE.md) for full usage examples.

## Roadmap

- **B0-PR1** (this): types + Zod schemas + ScopeViolationError
- **B0-PR2**: OAuth bridge helpers (`getEffectiveTenantId`, `resolveBearer`)
- **B0-PR3**: npm publish + CI release pipeline

## License

MIT — see [LICENSE](./LICENSE)
