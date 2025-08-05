import type { User } from "@supabase/supabase-js";

export interface TRPCContext {
  user: User | null;
  bazId: string | null;
}

export async function createTRPCContext(): Promise<TRPCContext> {
  return {
    user: null,
    bazId: null,
  };
}