# Changelog

All notable changes to `@vantageos/cloud-identity` will be documented in this file.

## [0.1.0] — 2026-06-13

Initial release: types + Zod schemas + ScopeViolationError. Foundation tenancy package for VantageOS Cloud products.

### Added
- `WorkspaceRole` literal union type (`"Admin" | "Editor" | "Viewer"`)
- `Workspace`, `WorkspaceMember`, `TenantContext` TypeScript interfaces
- Zod schemas: `workspaceRoleSchema`, `workspaceSchema`, `workspaceMemberSchema`, `tenantContextSchema`
- `ScopeViolationError` class with typed `code: "SCOPE_VIOLATION"` discriminator and structured payload
- 100% test coverage on all runtime modules (26 tests passing)
- Dual ESM + CJS build via tsup
