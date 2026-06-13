/**
 * WorkspaceRole — the set of roles a member can hold within a workspace.
 */
export type WorkspaceRole = "Admin" | "Editor" | "Viewer";

/**
 * Workspace — a top-level tenancy unit for VantageOS Cloud.
 */
export interface Workspace {
  /** Unique identifier for this workspace */
  id: string;
  /** Human-readable display name */
  name: string;
  /** URL-safe slug used in routing and API paths */
  slug: string;
  /** ISO-8601 timestamp of workspace creation */
  createdAt: string;
  /** User ID of the workspace owner */
  ownerId: string;
}

/**
 * WorkspaceMember — an association between a user and a workspace with a role.
 */
export interface WorkspaceMember {
  /** ID of the workspace this membership belongs to */
  workspaceId: string;
  /** ID of the member user */
  userId: string;
  /** Role assigned to this member in the workspace */
  role: WorkspaceRole;
}

/**
 * TenantContext — the resolved tenant identity for a request scope.
 * Carries workspaceId, userId, role, and the canonical tenantId used for
 * cross-product scope enforcement (ScopeViolationError).
 */
export interface TenantContext {
  /** ID of the workspace associated with this request */
  workspaceId: string;
  /** ID of the authenticated user */
  userId: string;
  /** Role of the authenticated user in this workspace */
  role: WorkspaceRole;
  /** Canonical tenant identifier — used for cross-tenant scope enforcement */
  tenantId: string;
}
