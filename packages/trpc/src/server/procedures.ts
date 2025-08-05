import { TRPCError, initTRPC } from "@trpc/server";
import superjson from "superjson";
import type { TRPCContext } from "./context.js";

// Create a more specific context type for authenticated users
interface AuthenticatedContext extends TRPCContext {
  user: NonNullable<TRPCContext["user"]>;
}

// Create a more specific context type for workspace-scoped operations
interface WorkspaceContext extends AuthenticatedContext {
  workspaceId: NonNullable<TRPCContext["workspaceId"]>;
}

const t = initTRPC.context<TRPCContext>().create({
  transformer: superjson,
});

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;

// Base procedure (no auth required)
export const publicProcedure = t.procedure;

// Auth middleware
const enforceUserIsAuthed = t.middleware(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    } as AuthenticatedContext,
  });
});

// Workspace middleware
const enforceWorkspaceAccess = t.middleware(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  if (!ctx.workspaceId) {
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: "Workspace context required",
    });
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
      workspaceId: ctx.workspaceId,
    } as WorkspaceContext,
  });
});

// Helper function to create procedures with type inference
function createProcedures() {
  const protectedProcedure = publicProcedure.use(enforceUserIsAuthed);
  const workspaceProcedure = protectedProcedure.use(enforceWorkspaceAccess);

  return {
    protectedProcedure,
    workspaceProcedure,
  };
}

// Export procedures
// TODO: Fix type annotation issue with Supabase User type in procedure exports
const procedures = createProcedures();

// ❌ This breaks type inference for createTRPCOptionsProxy
// TypeScript errors when removed:
// - TS2742: The inferred type cannot be named without a reference to '@supabase/supabase-js'
// - TS4023: Exported variable has or is using name from external module but cannot be named
export const protectedProcedure = procedures.protectedProcedure as any;
export const workspaceProcedure = procedures.workspaceProcedure as any;