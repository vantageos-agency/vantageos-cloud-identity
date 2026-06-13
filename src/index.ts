// Types
export type { Workspace, WorkspaceMember, WorkspaceRole, TenantContext } from "./types.js";

// Zod schemas
export {
  workspaceRoleSchema,
  workspaceSchema,
  workspaceMemberSchema,
  tenantContextSchema,
} from "./schemas.js";

// Errors
export { ScopeViolationError } from "./errors.js";
export type { ScopeViolationPayload } from "./errors.js";
