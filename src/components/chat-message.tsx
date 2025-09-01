'use client';

import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface ChatMessageProps {
  message: Message;
  handleOptionClick: (messageId: string, option: string) => void;
}

const ChatMessage = ({ message, handleOptionClick }: ChatMessageProps) => {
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
          'max-w-md rounded-lg p-3 shadow-md',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground'
        )}
      >
        <div className="text-sm">{message.content}</div>
        {message.options && message.showOptions && (
          <div className="mt-4 flex flex-col items-start space-y-2">
            {message.options.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="bg-background/20 hover:bg-accent/20 border-accent/50 text-accent-foreground"
                onClick={() => handleOptionClick(message.id, option)}
              >
                {option}
              </Button>
            ))}
          </div>
        )}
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
