export interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string | React.ReactNode;
  options?: string[];
  showOptions?: boolean;
}
