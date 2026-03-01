
export type Channel = 'whatsapp' | 'facebook' | 'instagram' | 'gmail';

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isBot: boolean;
  channel: Channel;
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  notes?: string;
  avatar: string;
  channel: Channel;
  status: 'lead' | 'customer' | 'prospect';
  pipelineStage: string;
  lastMessage?: string;
  lastMessageTime?: Date;
}

export interface PipelineStage {
  id: string;
  title: string;
  color: string;
}

export interface ConnectionConfig {
  id: string;
  isConnected: boolean;
  credentials: Record<string, string>;
  lastSync?: Date;
}
