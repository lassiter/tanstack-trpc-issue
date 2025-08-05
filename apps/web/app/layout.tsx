'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import { useState } from 'react';
import superjson from 'superjson';

import { api } from '@/lib/trpc';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  const [trpcClient] = useState(() =>
    api.createClient({
      links: [
        httpBatchLink({
          url: '/api/trpc',
          // Add this if your tRPC endpoint is different
          // url: 'http://localhost:3000/api/trpc',
          transformer: superjson,
        }),
      ],
    }),
  );

  return (
    <html lang="en">
      <body>
          <QueryClientProvider client={queryClient}>
            <api.Provider client={trpcClient} queryClient={queryClient}>
              {children}
            </api.Provider>
          </QueryClientProvider>
      </body>
    </html>
  );
}