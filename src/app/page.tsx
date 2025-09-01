'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlusSquare, Send, Bot } from 'lucide-react';
import ChatMessage from '@/components/chat-message';
import LoadingDots from '@/components/loading-dots';
import { generateJobDisplacementResponse } from '@/ai/flows/generate-job-displacement-response';
import type { Message } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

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

  const handleOptionClick = (messageId: string, option: string) => {
    if (option.toLowerCase().includes("take ai's job")) {
      window.open('https://www.google.com/search?q=how+to+take+ai+job', '_blank');
    }
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId ? { ...m, showOptions: false } : m
      )
    );
  };
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResult = await generateJobDisplacementResponse({});
      const parts = aiResult.response.split('\n').filter((p) => p.trim() !== '');
      const content = parts[0] || "I'm not sure what to say.";
      const options = parts.slice(1).map((opt) => opt.replace(/^\d+\.\s*/, '').trim());

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content,
        options: options.length > 0 ? options : undefined,
        showOptions: options.length > 0,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get a response from the AI.',
      });
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: "Sorry, I couldn't process that. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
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
                 <Bot className="h-16 w-16 text-primary mb-4" />
                <h2 className="text-2xl font-semibold">SpoofGPT</h2>
                <p>Ask me anything. Or don't. I might take your job.</p>
              </div>
            )}
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} handleOptionClick={handleOptionClick} />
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
              className="flex-1 bg-secondary border-none focus-visible:ring-1 focus-visible:ring-primary"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isLoading}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
