'use client';

import { useEffect, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { Bot, MessageSquare, Send, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

export function CommandBar({ children, userId }: { children: React.ReactNode; userId?: string }) {
  const [open, setOpen] = useState(false);
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });
  const [input, setInput] = useState('');
  const isLoading = status === 'submitted' || status === 'streaming';
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput('');
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
      {/* Global header */}
      <header className="h-12 shrink-0 flex items-center justify-between px-6 border-b border-border bg-background">
        <span className="text-sm font-medium text-muted-foreground">Castler HR</span>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-md border border-border bg-background hover:bg-muted transition-colors text-foreground"
        >
          <MessageSquare size={14} className="text-muted-foreground" />
          <span>Ask agent</span>
        </button>
      </header>

      {/* Page content */}
      <main className="flex-1 overflow-auto">{children}</main>

      {/* Command bar dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="sm:max-w-[640px] h-[70vh] p-0 gap-0 flex flex-col overflow-hidden"
        >
          {/* Dialog header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-primary text-primary-foreground rounded-t-xl shrink-0">
            <div className="flex items-center gap-2">
              <Bot size={16} />
              <DialogTitle className="text-sm font-semibold text-primary-foreground">
                Ask HR Agent
              </DialogTitle>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              <X size={15} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20 min-h-0">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center gap-3 mt-8 px-4 text-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                  <MessageSquare size={22} />
                </div>
                <p className="text-sm font-medium text-foreground">How can I help you?</p>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
                  Ask about HR policies, employee management, offer letters, or anything else.
                </p>
                <div className="flex flex-col gap-2 w-full mt-1 max-w-xs">
                  {[
                    'What are the leave policies?',
                    'Draft an offer letter',
                    'How do I add an employee?',
                  ].map((s) => (
                    <button
                      key={s}
                      onClick={() => { sendMessage({ text: s }); }}
                      className="text-left text-xs px-3 py-2 rounded-md border border-border bg-background hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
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
              ))
            )}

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
          <form onSubmit={handleSubmit} className="px-4 py-3 border-t border-border bg-background shrink-0">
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
        </DialogContent>
      </Dialog>
    </div>
  );
}
