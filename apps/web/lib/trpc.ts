'use client';

import { createTRPCContext } from '@trpc/tanstack-react-query';
import type { AppRouter } from '@repro/trpc/server';

export const {useTRPC} = createTRPCContext<AppRouter>();