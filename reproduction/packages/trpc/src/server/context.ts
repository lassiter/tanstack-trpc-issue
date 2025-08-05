import type { User } from "@supabase/supabase-js";

// ⚠️ Using Supabase User type here causes the TypeScript portability issue
export interface TRPCContext {
  user: User | null;
  workspaceId: string | null;
}

export async function createTRPCContext(): Promise<TRPCContext> {
  return {
    user: null,
    workspaceId: null,
  };
}