import { z } from "zod";
import { createTRPCRouter, workspaceProcedure } from "../server/procedures.js";

export const fooRouter = createTRPCRouter({
  list: workspaceProcedure.query(async ({ ctx }) => {
    return ["foo1", "foo2", "foo3"];
  }),

  create: workspaceProcedure
    .input(z.object({ name: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return { id: "new-foo", name: input.name };
    }),
});