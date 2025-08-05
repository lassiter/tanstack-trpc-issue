import { fooRouter } from "../routers/requests.js";
import { createTRPCRouter } from "./procedures.js";

export const appRouter = createTRPCRouter({
  foo: fooRouter,
});

export type AppRouter = typeof appRouter;