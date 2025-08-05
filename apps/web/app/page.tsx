'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/lib/trpc';

export default function HomePage() {
  const utils = api.useUtils();

  // ❌ TypeScript Error: Property 'queryOptions' does not exist on type 'DecoratedRouterRecord<...>'
  const { data: fooList, isLoading } = useQuery(
    utils.foo.list.queryOptions({}),
  );

  // ❌ TypeScript Error: Property 'mutationOptions' does not exist on type 'DecorateMutationProcedure<...>'
  const { mutateAsync: createFoo } = useMutation(
    utils.foo.create.mutationOptions({}),
  );

  // Alternative: This would work with the traditional tRPC React Query integration
  // const { data: fooList, isLoading } = api.foo.list.useQuery({});
  // const { mutateAsync: createFoo } = api.foo.create.useMutation({});

  const handleCreateFoo = async () => {
    try {
      await createFoo({ name: 'New Foo Item' });
    } catch (error) {
      console.error('Failed to create foo:', error);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>tRPC Tanstack React Query Issue Reproduction</h1>
      
      <div style={{ marginBottom: '2rem' }}>
        <h2>Current Status</h2>
        <p>
          This page attempts to use <code>utils.foo.list.queryOptions()</code> and{' '}
          <code>utils.foo.create.mutationOptions()</code> but they don't exist due to 
          TypeScript issues with the tRPC server procedures.
        </p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2>Expected Behavior</h2>
        <p>According to the tRPC docs, this should work:</p>
        <pre style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '4px' }}>
{`const utils = api.useUtils();
const query = useQuery(utils.foo.list.queryOptions());
const mutation = useMutation(utils.foo.create.mutationOptions());`}
        </pre>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2>Actual Behavior</h2>
        <p>TypeScript errors:</p>
        <ul>
          <li>Property 'queryOptions' does not exist on type 'DecoratedRouterRecord'</li>
          <li>Property 'mutationOptions' does not exist on type 'DecorateMutationProcedure'</li>
        </ul>
      </div>

      <div>
        <h2>Data</h2>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <>
            <p>Foo items: {JSON.stringify(fooList)}</p>
            <button onClick={handleCreateFoo} style={{ 
              padding: '0.5rem 1rem', 
              fontSize: '1rem',
              cursor: 'pointer' 
            }}>
              Create New Foo
            </button>
          </>
        )}
      </div>
    </div>
  );
}