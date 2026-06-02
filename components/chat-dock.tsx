'use client';

import { useEffect, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { MessageSquare, Send, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ChatDock() {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });
  const [input, setInput] = useState('');
  const isLoading = status === 'submitted' || status === 'streaming';
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput('');
    inputRef.current?.focus();
  }

  return (
    <aside className="w-[380px] shrink-0 flex flex-col border-l border-border bg-background h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border bg-primary text-primary-foreground">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-foreground/20">
          <Bot size={16} />
        </div>
        <div>
          <p className="text-sm font-semibold leading-none">HR Assistant</p>
          <p className="text-xs text-primary-foreground/70 mt-0.5">Powered by Claude</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-xs text-primary-foreground/70">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
        {messages.length === 0 && (
          <div className="flex flex-col items-center gap-3 mt-10 px-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
              <MessageSquare size={22} />
            </div>
            <p className="text-sm font-medium text-foreground">How can I help you?</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Ask me about HR policies, employee management, offer letters, salary, or anything else.
            </p>
            <div className="flex flex-col gap-2 w-full mt-2">
              {[
                'What are the leave policies?',
                'Draft an offer letter',
                'How do I add an employee?',
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    sendMessage({ text: suggestion });
                  }}
                  className="text-left text-xs px-3 py-2 rounded-md border border-border bg-background hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={cn('flex gap-2', message.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            {message.role === 'assistant' && (
              <div className="flex items-end shrink-0">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot size={12} className="text-primary" />
                </div>
              </div>
            )}
            <div
              className={cn(
                'max-w-[78%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed',
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-sm'
                  : 'bg-background text-foreground border border-border rounded-bl-sm shadow-sm'
              )}
            >
              {message.parts
                .filter((p) => p.type === 'text')
                .map((p) => p.text)
                .join('')}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-2 justify-start">
            <div className="flex items-end shrink-0">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Bot size={12} className="text-primary" />
              </div>
            </div>
            <div className="bg-background border border-border px-3 py-2.5 rounded-2xl rounded-bl-sm shadow-sm">
              <div className="flex space-x-1 items-center h-4">
                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:150ms]" />
                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="px-3 py-3 border-t border-border bg-background">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-muted/30 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/30 transition-all">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask something about HR..."
            disabled={isLoading}
            className="flex-1 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary text-primary-foreground disabled:opacity-40 hover:bg-primary/90 transition-colors shrink-0"
          >
            <Send size={13} />
          </button>
        </div>
      </form>
    </aside>
  );
}
