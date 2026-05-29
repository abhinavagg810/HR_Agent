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

