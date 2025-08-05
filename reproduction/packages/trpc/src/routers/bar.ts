import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../server/procedures.js";

export const barRouter = createTRPCRouter({
  get: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return { id: input.id, value: `bar-${input.id}` };
    }),

  update: publicProcedure
    .input(z.object({ id: z.string(), value: z.string() }))
    .mutation(async ({ input }) => {
      return { id: input.id, value: input.value, updated: true };
    }),
});