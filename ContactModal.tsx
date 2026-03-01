
import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Send, 
  Phone, 
  Video, 
  MoreVertical, 
  Smile, 
  Paperclip,
  Instagram,
  Facebook,
  Mail,
  MessageCircle,
  Edit2,
  MessageSquare,
  Trash2
} from 'lucide-react';
import { Contact, Message, Channel } from '../types';

interface InboxViewProps {
  contacts: Contact[];
  messages: Record<string, Message[]>;
  setMessages: React.Dispatch<React.SetStateAction<Record<string, Message[]>>>;
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  onEditContact: (contact: Contact) => void;
  onDeleteContact: (id: string) => void;
}

const ChannelIcon = ({ channel, className }: { channel: Channel, className?: string }) => {
  switch (channel) {
    case 'whatsapp': return <MessageCircle className={`text-green-500 ${className}`} />;
    case 'facebook': return <Facebook className={`text-blue-600 ${className}`} />;
    case 'instagram': return <Instagram className={`text-pink-500 ${className}`} />;
    case 'gmail': return <Mail className={`text-red-500 ${className}`} />;
    default: return null;
  }
};

const InboxView: React.FC<InboxViewProps> = ({ contacts, messages, setMessages, setContacts, onEditContact, onDeleteContact }) => {
  const location = useLocation();
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [filter, setFilter] = useState<string>('Todos');
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredContacts = contacts.filter(c => {
    const contactMessages = messages[c.id] || [];
    const lastMessage = contactMessages[contactMessages.length - 1];
    // Unread = last message is from client (not bot, not user 'me')
    const isUnread = lastMessage && !lastMessage.isBot && lastMessage.senderId !== 'me';

    if (filter === 'No leídos') return isUnread;
    if (filter === 'Todos') return true;
    if (filter === 'WhatsApp') return c.channel === 'whatsapp';
    if (filter === 'FB') return c.channel === 'facebook';
    if (filter === 'IG') return c.channel === 'instagram';
    if (filter === 'Gmail') return c.channel === 'gmail';
    return true;
  });

  useEffect(() => {
    const state = location.state as { contactId?: string };
    if (state?.contactId) {
      setSelectedContactId(state.contactId);
    } else if (!selectedContactId && filteredContacts.length > 0) {
      setSelectedContactId(filteredContacts[0].id);
    }
  }, [location.state, contacts, filter]);

  const selectedContact = contacts.find(c => c.id === selectedContactId);
  const currentMessages = selectedContactId ? messages[selectedContactId] || [] : [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMessages]);

  const handleSendMessage = () => {
    if (!inputText.trim() || !selectedContactId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text: inputText,
      timestamp: new Date(),
      isBot: false,
      channel: selectedContact?.channel || 'whatsapp'
    };

    setMessages(prev => ({
      ...prev,
      [selectedContactId]: [...(prev[selectedContactId] || []), newMessage]
    }));

    setContacts(prev => prev.map(c => 
      c.id === selectedContactId 
        ? { ...c, lastMessage: inputText, lastMessageTime: new Date() } 
        : c
    ));

    setInputText('');
  };

  const handleDelete = () => {
    if (selectedContactId) {
      onDeleteContact(selectedContactId);
      setSelectedContactId(null);
      setShowMenu(false);
    }
  };

  return (
    <div className="flex h-full bg-white">
      {/* Chat List */}
      <div className="w-80 border-r flex flex-col shrink-0">
        <div className="p-4 border-b">
          <h2 className="text-lg font-bold text-slate-800">Mensajes</h2>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['Todos', 'No leídos', 'WhatsApp', 'FB', 'IG', 'Gmail'].map(f => (
              <button 
                key={f} 
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  filter === f ? 'bg-[#989164] text-white' : 'bg-slate-100 text-slate-600 hover:bg-[#989164]/10 hover:text-[#989164]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredContacts.length > 0 ? filteredContacts.map(contact => {
            const contactMessages = messages[contact.id] || [];
            const lastMsg = contactMessages[contactMessages.length - 1];
            const isUnread = lastMsg && !lastMsg.isBot && lastMsg.senderId !== 'me';

            return (
              <button
                key={contact.id}
                onClick={() => setSelectedContactId(contact.id)}
                className={`w-full p-4 flex items-start gap-3 hover:bg-slate-50 transition-colors border-b border-slate-50 ${selectedContactId === contact.id ? 'bg-[#989164]/5 border-l-4 border-l-[#989164]' : ''}`}
              >
                <div className="relative shrink-0">
                  <img src={contact.avatar} alt={contact.firstName} className="w-12 h-12 rounded-full object-cover" />
                  <div className="absolute -bottom-1 -right-1 bg-white p-0.5 rounded-full">
                    <ChannelIcon channel={contact.channel} className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className={`font-semibold text-slate-800 truncate ${isUnread ? 'font-bold' : ''}`}>
                      {contact.firstName} {contact.lastName}
                    </h4>
                    <span className="text-[10px] text-slate-400">
                      {contact.lastMessageTime?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-xs truncate flex-1 ${isUnread ? 'text-slate-900 font-medium' : 'text-slate-500'}`}>
                      {contact.lastMessage}
                    </p>
                    {isUnread && <span className="w-2 h-2 bg-[#989164] rounded-full shrink-0"></span>}
                  </div>
                </div>
              </button>
            );
          }) : (
            <div className="p-8 text-center text-slate-400 text-sm">No hay chats en esta categoría</div>
          )}
        </div>
      </div>

      {/* Chat Window */}
      {selectedContact ? (
        <div className="flex-1 flex flex-col bg-slate-50">
          {/* Chat Header */}
          <div className="h-16 bg-white border-b px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <img src={selectedContact.avatar} alt={selectedContact.firstName} className="w-10 h-10 rounded-full" />
              <div>
                <h3 className="font-bold text-slate-800 leading-none">{selectedContact.firstName} {selectedContact.lastName}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">En línea • {selectedContact.channel}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-400 relative">
              <button className="hover:text-[#989164] transition-colors"><Phone className="w-5 h-5" /></button>
              <button className="hover:text-[#989164] transition-colors"><Video className="w-5 h-5" /></button>
              <div className="relative">
                <button 
                  onClick={() => setShowMenu(!showMenu)}
                  className={`p-1 rounded-lg transition-colors ${showMenu ? 'bg-slate-100 text-[#989164]' : 'hover:text-[#989164]'}`}
                >
                  <MoreVertical className="w-5 h-5" />
                </button>
                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-30">
                    <button 
                      onClick={() => {
                        onEditContact(selectedContact);
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" /> Editar Contacto
                    </button>
                    <button 
                      onClick={handleDelete}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" /> Eliminar Contacto
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
            {currentMessages.map((msg, i) => (
              <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                  msg.senderId === 'me' 
                    ? 'bg-[#989164] text-white rounded-tr-none' 
                    : msg.isBot 
                      ? 'bg-slate-800 text-white rounded-tl-none' 
                      : 'bg-white text-slate-800 rounded-tl-none'
                }`}>
                  {msg.isBot && <div className="text-[10px] font-bold text-white/70 mb-1 uppercase tracking-widest">Bot India Brava</div>}
                  <p>{msg.text}</p>
                  <div className={`text-[10px] mt-1 text-right ${msg.senderId === 'me' || msg.isBot ? 'text-white/70' : 'text-slate-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t">
            <div className="flex items-center gap-3 bg-slate-100 rounded-2xl px-4 py-2">
              <button className="text-slate-400 hover:text-[#989164]"><Smile className="w-5 h-5" /></button>
              <button className="text-slate-400 hover:text-[#989164]"><Paperclip className="w-5 h-5" /></button>
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe un mensaje..." 
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className={`p-2 rounded-xl transition-all ${inputText.trim() ? 'bg-[#989164] text-white' : 'bg-slate-200 text-slate-400'}`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 text-slate-400">
          <MessageSquare className="w-16 h-16 mb-4 opacity-20" />
          <p>Selecciona una conversación para empezar</p>
        </div>
      )}
    </div>
  );
};

export default InboxView;
