import { fooRouter } from "../routers/requests.js";
import { barRouter } from "../routers/bar.js";
import { createTRPCRouter } from "./procedures.js";

export const appRouter = createTRPCRouter({
  foo: fooRouter,
  bar: barRouter,
});

export type AppRouter = typeof appRouter;