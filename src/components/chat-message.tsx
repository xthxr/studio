'use client';

import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={cn('flex items-start gap-4 my-6', {
        'justify-end': isUser,
      })}
    >
      {!isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-accent text-accent-foreground">
            AI
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-md rounded-lg p-3 shadow-md relative overflow-hidden',
          isUser
            ? 'bg-primary/80 text-primary-foreground dark:bg-primary/50 dark:backdrop-blur-sm'
            : 'bg-secondary text-secondary-foreground dark:bg-white/10 dark:backdrop-blur-sm'
        )}
      >
        <div
          className={cn(
            'absolute inset-0 size-full bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-500 dark:opacity-10',
             isUser ? 'from-white/30' : 'from-white/20'
          )}
          style={{ transform: 'rotate(45deg) scale(1.5)', transformOrigin: 'center' }}
        />
        <div className="text-sm relative">{message.content}</div>
      </div>
      {isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};

export default ChatMessage;
