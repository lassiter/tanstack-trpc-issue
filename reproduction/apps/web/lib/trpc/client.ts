import { createTRPCContext } from "@trpc/tanstack-react-query";
import type { AppRouter } from "@repro/trpc/server";

// ✅ Create tRPC context with provider approach (recommended for SSR)
// This should provide useTRPC hook that returns utils with queryOptions/mutationOptions
export const { TRPCProvider, useTRPC, useTRPCClient } = createTRPCContext<AppRouter>();