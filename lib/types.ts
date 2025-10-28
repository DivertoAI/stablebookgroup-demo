export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

export interface MeetingBooking {
  name: string;
  company: string;
  email: string;
  phone?: string;
  timeSlot: string;
  timestamp: Date;
}

export interface KnowledgeBaseItem {
  question: string;
  answer: string;
  category: 'distribution' | 'foreign-rights' | 'production' | 'fulfillment' | 'general';
}
