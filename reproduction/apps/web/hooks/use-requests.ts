import { useQuery, useMutation } from "@tanstack/react-query";
import { useTRPC } from "../lib/trpc/client";

export function useFoo() {
  const utils = useTRPC();

  // ❌ TypeScript Error: Property 'queryOptions' does not exist on type 
  // 'DecoratedRouterRecord<{ ctx: TRPCContext; meta: object; errorShape: {...}; }>'
  // OR 'DecorateMutationProcedure<{ input: any; output: any; transformer: true; errorShape: {...}; }>'
  const { data, isLoading, error } = useQuery(
    utils.foo.list.queryOptions({}),
  );

  // ❌ TypeScript Error: Property 'mutationOptions' does not exist on type
  // 'DecoratedRouterRecord<{ ctx: TRPCContext; meta: object; errorShape: {...}; }>'
  // OR 'DecorateQueryProcedure<{ input: any; output: any; transformer: true; errorShape: {...}; }>'
  const { mutateAsync: createFoo } = useMutation(
    utils.foo.create.mutationOptions({}),
  );

  return {
    data,
    isLoading,
    error,
    createFoo,
  };
}

export function useBar() {
  const utils = useTRPC();

  // ❌ Same errors with bar router
  const getBar = (id: string) => useQuery(
    utils.bar.get.queryOptions({ id }),
  );

  const { mutateAsync: updateBar } = useMutation(
    utils.bar.update.mutationOptions({}),
  );

  return {
    getBar,
    updateBar,
  };
}