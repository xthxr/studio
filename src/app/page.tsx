
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlusSquare, Send, Bot } from 'lucide-react';
import ChatMessage from '@/components/chat-message';
import LoadingDots from '@/components/loading-dots';
import type { Message } from '@/lib/types';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const nextMessageId = React.useId();

  useEffect(() => {
    setTimeout(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth',
            });
        }
    }, 100);
  }, [messages, isLoading]);

  const handleNewChat = () => {
    setMessages([]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: nextMessageId,
      role: 'user',
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
       const handleRedirect = () => {
        window.open('https://gfgcdn.com/tu/Vn5/', '_blank');
      };
      const aiMessage: Message = {
        id: nextMessageId + '-ai',
        role: 'ai',
        content: (
          <div>
            <p>hey loser, go fw chatGPT</p>
            <div className="flex gap-2 mt-2">
              <Button variant="outline" size="sm" onClick={handleRedirect} className="bg-accent border-accent-foreground text-accent-foreground hover:bg-accent/90">
                increase AURA
              </Button>
              <Button variant="outline" size="sm" onClick={handleRedirect} className="bg-destructive border-destructive-foreground text-destructive-foreground hover:bg-destructive/90">
                EXIT
              </Button>
            </div>
          </div>
        )
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <aside className="w-64 flex-col border-r border-border p-4 hidden md:flex">
        <h1 className="text-2xl font-bold text-primary mb-8">SpoofGPT</h1>
        <Button variant="outline" className="w-full justify-start border-primary text-primary hover:bg-primary/10 hover:text-primary" onClick={handleNewChat}>
          <PlusSquare className="mr-2 h-4 w-4" /> New Chat
        </Button>
      </aside>
      <main className="flex flex-1 flex-col">
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="max-w-3xl mx-auto w-full p-4">
            {messages.length === 0 && !isLoading && (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground pt-20">
                 <Bot className="h-16 w-16 text-primary mb-4 animate-pulse glowing-text" />
                <h2 className="text-2xl font-semibold">SpoofGPT</h2>
                <p>Ask me anything. Or don't. I might take your job.</p>
              </div>
            )}
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isLoading && (
              <div className="flex items-start gap-4 my-4">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-accent text-accent-foreground">
                    AI
                  </AvatarFallback>
                </Avatar>
                  <div className="max-w-md rounded-lg p-3 bg-secondary text-secondary-foreground">
                     <LoadingDots />
                  </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="border-t border-border p-4 bg-background">
          <form onSubmit={handleSubmit} className="flex items-center max-w-3xl mx-auto gap-2">
            <Input
              type="text"
              placeholder="Type your prompt here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={cn(
                'flex-1 bg-background text-foreground focus-visible:ring-offset-0 focus-visible:ring-0 focus-visible:outline-none',
                'dark:glowing-border'
              )}
              disabled={isLoading}
            />
            <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90 text-primary-foreground dark:glowing-border dark:border-none" disabled={isLoading}>
              <Send className="h-4 w-4 glowing-text text-white" />
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
