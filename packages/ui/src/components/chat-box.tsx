'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Button } from './button';

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export type ChatBoxProps = {
  messages: ChatMessage[];
  onSend: (content: string) => Promise<void> | void;
  placeholder?: string;
};

export function ChatBox({ messages, onSend, placeholder }: ChatBoxProps) {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.trim()) return;
    await onSend(input);
    setInput('');
  }

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setInput(event.target.value);
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/60 p-4"
      >
        {messages.map((message) => (
          <article
            key={message.id}
            className={
              message.role === 'assistant'
                ? 'rounded-lg bg-primary/20 p-3 text-sm text-primary-foreground'
                : 'rounded-lg bg-slate-800/60 p-3 text-sm'
            }
          >
            {message.content}
          </article>
        ))}
      </div>
      <form onSubmit={submit} className="flex gap-3">
        <input
          className="flex-1 rounded-lg border border-slate-800 bg-slate-950 px-4 py-2 text-sm"
          placeholder={placeholder ?? 'Posez une question...'}
          value={input}
          onChange={onChange}
        />
        <Button type="submit">Envoyer</Button>
      </form>
    </div>
  );
}
