import { z } from "zod";
import type { TenantContext, Workspace, WorkspaceMember, WorkspaceRole } from "./types.js";

/**
 * workspaceRoleSchema — validates the WorkspaceRole literal union.
 */
export const workspaceRoleSchema: z.ZodType<WorkspaceRole> = z.enum(["Admin", "Editor", "Viewer"]);

/**
 * workspaceSchema — validates a Workspace object.
 */
export const workspaceSchema: z.ZodType<Workspace> = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.string(),
  ownerId: z.string(),
});

/**
 * workspaceMemberSchema — validates a WorkspaceMember object.
 */
export const workspaceMemberSchema: z.ZodType<WorkspaceMember> = z.object({
  workspaceId: z.string(),
  userId: z.string(),
  role: workspaceRoleSchema,
});

/**
 * tenantContextSchema — validates a TenantContext object.
 */
export const tenantContextSchema: z.ZodType<TenantContext> = z.object({
  workspaceId: z.string(),
  userId: z.string(),
  role: workspaceRoleSchema,
  tenantId: z.string(),
});
