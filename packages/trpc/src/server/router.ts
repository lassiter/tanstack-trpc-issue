import { fooRouter } from "../routers/foo.js";
import { createTRPCRouter } from "./procedures.js";

export const appRouter = createTRPCRouter({
  foo: fooRouter,
});

export type AppRouter = typeof appRouter;