# tRPC Tanstack React Query Integration Issue

## Problem

When trying to use tRPC with Tanstack React Query integration, the `queryOptions` and `mutationOptions` methods are not available on tRPC procedures, causing TypeScript errors.

## Environment

- `@trpc/tanstack-react-query`: ^11.4.3
- `@tanstack/react-query`: ^5.79.0
- `@trpc/client`: ^11.4.3
- `@trpc/server`: ^11.4.3
- `@trpc/react-query`: ^11.4.3
- Next.js: ^14.0.0
- TypeScript: ^5.0.0

## Expected Behavior

According to the [tRPC Tanstack React Query docs](https://trpc.io/docs/client/tanstack-react-query), we should be able to use:

```typescript
// In component with provider pattern:
const utils = api.useUtils();
const query = useQuery(utils.foo.list.queryOptions());  
const mutation = useMutation(utils.foo.create.mutationOptions());
```

## Actual Behavior

```typescript
// TypeScript errors:
// Property 'queryOptions' does not exist on type 'DecoratedRouterRecord<...>'
// Property 'mutationOptions' does not exist on type 'DecorateMutationProcedure<...>'
```

## Root Cause

The tRPC procedures are cast to `any` due to TypeScript portability issues with Supabase User types, which breaks type inference for the Tanstack React Query integration.

## Setup Instructions

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Run type check to see errors:**
   ```bash
   pnpm run check
   ```

3. **Run development server:**
   ```bash
   pnpm run dev
   ```

4. **Observe the issues:**
   - Navigate to `http://localhost:3000`
   - Check browser console and terminal for TypeScript errors
   - Try to use `utils.foo.list.queryOptions()` in components
   - Observe missing queryOptions/mutationOptions methods

## Project Structure

```
├── packages/
│   └── trpc/                 # tRPC server package
│       ├── src/
│       │   ├── server/
│       │   │   ├── context.ts       # TRPC context with Supabase User type
│       │   │   ├── procedures.ts    # Procedures cast to 'any' due to type issues
│       │   │   └── router.ts        # Main app router
│       │   └── routers/
│       │       └── requests.ts      # Simple foo router for testing
│       └── package.json
└── apps/
    └── web/                  # Next.js web app
        ├── app/
        │   ├── layout.tsx           # Root layout with tRPC provider
        │   └── page.tsx             # Homepage demonstrating the issue
        ├── lib/
        │   └── trpc.ts             # tRPC client setup
        └── package.json
```

## Key Files

- **packages/trpc/src/server/procedures.ts** - Shows the `as any` cast causing the issue
- **apps/web/lib/trpc.ts** - tRPC client setup with provider pattern
- **apps/web/app/layout.tsx** - Provider setup following tRPC docs
- **apps/web/app/page.tsx** - Usage showing missing queryOptions/mutationOptions

## Expected vs Actual Types

**Expected:**
```typescript
utils.foo.list.queryOptions // Should exist and return QueryOptions
utils.foo.create.mutationOptions // Should exist and return MutationOptions
```

**Actual:**
```typescript
utils.foo.list.queryOptions // ❌ Property 'queryOptions' does not exist
utils.foo.create.mutationOptions // ❌ Property 'mutationOptions' does not exist
```

## The Core Issue

This demonstrates that the problem isn't with client setup (provider vs proxy approach) but with server-side procedure type exports being broken by TypeScript portability issues, specifically around Supabase's User type causing procedures to be cast as `any`.