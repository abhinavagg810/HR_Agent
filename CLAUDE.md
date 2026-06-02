# Castler HR Agent - Project Documentation

## Overview

The Castler HR Agent is an AI-powered chatbot built with Next.js 14, TypeScript, and the Vercel AI SDK. It provides HR-related assistance powered by Claude Sonnet 3.5, a state-of-the-art language model from Anthropic.

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0 with PostCSS
- **UI Components**: shadcn/ui (custom component library)
- **AI/LLM**: 
  - Vercel AI SDK (`ai`) - unified API for LLM providers
  - Anthropic SDK (`@ai-sdk/anthropic`) - Claude integration
  - Claude 3.5 Sonnet - the underlying language model
- **Build Tool**: npm

## Project Structure

```
hr-agent/
├── app/                          # Next.js 14 App Router directory
│   ├── api/
│   │   └── chat/
│   │       └── route.ts         # Chat API endpoint (server-side)
│   ├── page.tsx                 # Home page with chat interface (client-side)
│   ├── layout.tsx               # Root layout wrapper
│   └── globals.css              # Global Tailwind styles
├── components/
│   └── ui/                      # shadcn/ui components
│       ├── button.tsx           # Reusable button component
│       └── ...                  # Additional UI components
├── lib/
│   └── utils.ts                 # Utility functions (shadcn/ui)
├── public/                      # Static assets
├── .env.local.example           # Environment variable template
├── components.json              # shadcn/ui configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── package.json                 # Project dependencies
└── CLAUDE.md                    # This file
```

## Key Conventions

### File Organization
- **Pages**: Use `.tsx` extension for all React components using TypeScript
- **API Routes**: Located under `app/api/` using Next.js route handlers
- **Components**: Store reusable components in `components/ui/`
- **Server vs Client**: Mark client components with `'use client'` directive

### Code Style
- **TypeScript**: Strict mode enabled - always type function parameters and return values
- **React**: Functional components with hooks (no class components)
- **Styling**: Tailwind CSS utility classes - avoid inline styles
- **Naming**: Use camelCase for functions/variables, PascalCase for components

### Component Patterns

#### Client Components (e.g., `page.tsx`)
```typescript
'use client';

import { useChat } from 'ai/react';
import { Button } from '@/components/ui/button';

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
  });

  return (
    // JSX with Tailwind classes
  );
}
```

#### Server Components (e.g., API routes in `route.ts`)
```typescript
import { anthropic } from '@ai-sdk/anthropic';
import { streamText } from 'ai';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: anthropic('claude-3-5-sonnet-20241022'),
    system: 'You are a helpful HR assistant...',
    messages,
  });

  return result.toDataStreamResponse();
}
```

## Environment Configuration

### Setup Instructions
1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Add your Anthropic API key:
   - Get your key from [Anthropic Console](https://console.anthropic.com)
   - Update `ANTHROPIC_API_KEY` in `.env.local`

3. Never commit `.env.local` to version control (already in `.gitignore`)

## Running the Project

### Development
```bash
npm run dev
```
Starts the development server at `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Architecture

### Chat Flow
1. **User Input** (Client): User types a message in the chat interface
2. **Message Submission** (Client): Message is sent via `useChat` hook to `/api/chat`
3. **API Processing** (Server): 
   - Request received at `/api/chat/route.ts`
   - Message history passed to Claude Sonnet
   - Response streamed back to client
4. **Display** (Client): Messages appear in real-time as they stream in

### Key Components

#### `/app/page.tsx` - Chat Interface
- Uses the `useChat` hook from `ai/react`
- Manages local message state and UI
- Handles user input and form submission
- Displays messages in a chat bubble format
- Shows loading state while waiting for response

#### `/app/api/chat/route.ts` - Chat API
- Receives POST requests with message history
- Uses `streamText` from Vercel AI SDK
- Integrates with Claude via `anthropic` model provider
- Streams responses for real-time user feedback
- System prompt defines HR assistant behavior

## Adding Tools (Future)

When adding tools/functions to the agent:

1. Define tool schemas in the API route using `tool` parameter in `streamText()`
2. Import tool handler functions from a utilities module
3. Use `onToolCall` to handle tool invocations server-side
4. Return tool results in the stream

Example structure for tools:
```
lib/
├── tools/
│   ├── employee-lookup.ts
│   ├── policy-search.ts
│   └── index.ts
```

## Dependencies

### Core Dependencies
- `next@16.2.6` - React framework
- `react@19.2.4` - UI library
- `ai@^6.0.191` - Vercel AI SDK
- `anthropic@^0.0.0` - Anthropic API client
- `@ai-sdk/anthropic` - AI SDK Anthropic provider

### Dev Dependencies
- `typescript@^5` - Type checking
- `tailwindcss@^4` - Utility-first CSS
- `eslint@^9` - Code linting
- `@tailwindcss/postcss@^4` - Tailwind PostCSS plugin

## Useful Resources

- [Next.js 14 Documentation](https://nextjs.org/docs)
- [Vercel AI SDK Documentation](https://sdk.vercel.ai/)
- [Anthropic API Documentation](https://docs.anthropic.com/)
- [Claude Models Documentation](https://docs.anthropic.com/claude/reference)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

## Development Tips

1. **Hot Reload**: Changes are automatically reflected during development
2. **API Testing**: Use curl or Postman to test `/api/chat` endpoint
3. **Type Safety**: Always run `npx tsc --noEmit` to check for TypeScript errors
4. **Performance**: Use React DevTools Profiler for optimization
5. **API Key Management**: Keep API keys in `.env.local`, never commit them

## Future Enhancements

- Add tool calling for:
  - Employee database lookups
  - Policy document searches
  - Leave/time-off management
  - Compliance checks
- Implement multi-turn conversation persistence
- Add chat history export
- Implement user authentication
- Add admin dashboard for agent configuration
- Implement conversation analytics

## Authentication & Access Control

### Architecture
- **Provider**: NextAuth.js v5 (beta) with magic-link email via **Resend**
- **Strategy**: Database sessions (SQLite via Prisma v7 + `@prisma/adapter-better-sqlite3`)
- **Access control**: Allowlist-based — only emails in `lib/auth/allowlist.ts` may sign in
- **Session lifetime**: 8 hours absolute, refreshed every 2 hours
- **Auth files**:
  - `auth.ts` — NextAuth config (root level)
  - `middleware.ts` — route protection (root level)
  - `app/api/auth/[...nextauth]/route.ts` — NextAuth API handler
  - `app/login/page.tsx` — magic-link sign-in form
  - `app/login/check-email/page.tsx` — post-send confirmation page

### User Role Hierarchy
```
HR_ADMIN  (rank 3)  — full access, can approve/reject drafts
HR_USER   (rank 2)  — standard HR operations
HR_VIEWER (rank 1)  — read-only access
```

### How to Add a New HR User
1. Edit `lib/auth/allowlist.ts` and add the user's email, role, and name to `ALLOWLIST`
2. Run `npx prisma db seed` to upsert the user into the database
3. The user can now sign in via magic link

### Protecting Server Components / Actions
All server components and server actions **must** call `getCurrentUser()` first:
```typescript
import { getCurrentUser } from "@/lib/auth/get-current-user";

export default async function SomePage() {
  const user = await getCurrentUser(); // redirects to /login if unauthenticated
  // ... rest of page
}
```

To require a minimum role:
```typescript
import { requireRole } from "@/lib/auth/get-current-user";

const user = await requireRole("HR_ADMIN"); // redirects to / if insufficient role
```

## Audit Logging

All significant user actions must be logged. Use `logAudit()` from `lib/audit.ts`:

```typescript
import { logAudit, AUDIT_ACTIONS } from "@/lib/audit";

await logAudit({
  userId: user.id,
  userEmail: user.email,
  action: AUDIT_ACTIONS.EMPLOYEE_VIEW,
  resourceType: "employee",
  resourceId: employeeId,
  // optional: request (for IP/UA extraction), metadata (non-PII context)
});
```

### Audit Rules
- **Never log PII in `metadata`** — use IDs (e.g., `resourceId`) not names, SSNs, or salary figures
- Use `resourceType` + `resourceId` to identify the record acted upon (IDs in URLs, not names)
- Mask sensitive fields by default in list views; log `EMPLOYEE_SENSITIVE_REVEAL` when unmasked
- All available action constants are in `AUDIT_ACTIONS` in `lib/audit.ts`

## Prisma v7 Notes

Prisma v7 uses the "client" engine and requires a driver adapter. This project uses `@prisma/adapter-better-sqlite3`:
- The `DATABASE_URL` env var (`file:./dev.db`) is read by `prisma.config.ts` for migrations
- `lib/prisma.ts` instantiates `PrismaBetterSqlite3({ url: DATABASE_URL })` and passes it as `adapter` to `PrismaClient`
- The schema's `datasource db` block does NOT include `url` (it is set in `prisma.config.ts` only)
- To run migrations: `npx prisma migrate dev --name <description>`
- To re-seed: `npx prisma db seed`

## Auth Split-Config Pattern

Auth.js v5 middleware runs on the **Edge runtime**, which cannot load Node.js modules (`fs`, `net`, etc.) or Prisma. The project uses the official split-config pattern to solve this:

| File | Runtime | Purpose |
|---|---|---|
| `auth.config.ts` | Edge-safe | Provider declarations, pages config, allowlist `signIn` callback — **no DB, no Prisma** |
| `auth.ts` | Node.js | Spreads `authConfig`, adds `PrismaAdapter`, `session` callback, audit `events` |
| `middleware.ts` | Edge | Calls `NextAuth(authConfig)` — uses edge-safe config only |

**Rule:** `middleware.ts` must ONLY import from `auth.config.ts`, never from `auth.ts`. Any callback or event that touches the database belongs in `auth.ts` only.

### Middleware implementation note

The middleware uses a **direct cookie check** (not the Auth.js `auth()` wrapper) to avoid Edge runtime issues with the Resend provider and Prisma. It checks for `authjs.session-token` or `__Secure-authjs.session-token`. Cookie presence is sufficient for middleware — full session validity is enforced by `getCurrentUser()` in each page.

### Defense-in-depth rule

**Every protected page MUST call `getCurrentUser()` as its first line.** Middleware is the first door; `getCurrentUser()` is the second. If middleware ever fails (matcher misconfiguration, Next.js version change, etc.), the page-level check still prevents data exposure.

```ts
// Required at the top of every server component page
import { getCurrentUser } from '@/lib/auth/get-current-user';

export default async function SomePage() {
  await getCurrentUser(); // redirects to /login if not authenticated
  // ... rest of page
}
```

Client component pages (e.g. those with file upload) must be split: a server component wrapper calls `getCurrentUser()`, then renders the client component as a child.

