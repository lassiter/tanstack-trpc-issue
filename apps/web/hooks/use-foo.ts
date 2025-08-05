import { useTRPC } from "@/lib/trpc";
import { useQuery, useMutation } from "@tanstack/react-query";


export function useFoo() {
  const trpc = useTRPC()
  // ❌ Property 'queryOptions' does not exist on type 'DecoratedQuery<...>'
  const { data, isLoading, error } = useQuery(
    trpc.foo.list.queryOptions({}, {
      staleTime: 5 * 60 * 1000,
    }),
  );

  // ❌ Property 'mutationOptions' does not exist on type 'DecoratedMutation<...>'
  const { mutateAsync: createRequestMutation } = useMutation(
    trpc.foo.create.mutationOptions({}),
  );

  return {
    data,
    isLoading,
    error,
    createRequest: createRequestMutation,
  };
}