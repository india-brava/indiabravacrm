
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Contact, PipelineStage } from '../types';
import { 
  MoreHorizontal, 
  MessageCircle, 
  Mail, 
  Facebook, 
  Instagram, 
  Filter, 
  User as UserIcon, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X,
  Settings
} from 'lucide-react';

interface PipelineViewProps {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  stages: PipelineStage[];
  setStages: React.Dispatch<React.SetStateAction<PipelineStage[]>>;
}

const ChannelIcon = ({ channel }: { channel: string }) => {
  switch (channel) {
    case 'whatsapp': return <MessageCircle className="w-3 h-3 text-green-500" />;
    case 'facebook': return <Facebook className="w-3 h-3 text-blue-600" />;
    case 'instagram': return <Instagram className="w-3 h-3 text-pink-500" />;
    case 'gmail': return <Mail className="w-3 h-3 text-red-500" />;
    default: return null;
  }
};

const PipelineView: React.FC<PipelineViewProps> = ({ contacts, setContacts, stages, setStages }) => {
  const navigate = useNavigate();
  const [channelFilter, setChannelFilter] = useState<string>('Todos');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [isEditingStages, setIsEditingStages] = useState(false);
  const [editingStageId, setEditingStageId] = useState<string | null>(null);
  const [tempStageTitle, setTempStageTitle] = useState("");

  const handleDragStart = (e: React.DragEvent, contactId: string) => {
    e.dataTransfer.setData("contactId", contactId);
    e.currentTarget.classList.add('opacity-50');
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('opacity-50');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-slate-300/50');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('bg-slate-300/50');
  };

  const handleDrop = (e: React.DragEvent, targetStageId: string) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-slate-300/50');
    const contactId = e.dataTransfer.getData("contactId");
    if (contactId) {
      setContacts(prev => prev.map(c => c.id === contactId ? { ...c, pipelineStage: targetStageId } : c));
    }
  };

  const handleContactClick = (contactId: string) => {
    navigate('/inbox', { state: { contactId } });
  };

  const addStage = () => {
    const newId = `stage-${Date.now()}`;
    setStages(prev => [...prev, { id: newId, title: "Nueva Etapa", color: "bg-slate-100 text-slate-700" }]);
  };

  const deleteStage = (id: string) => {
    if (contacts.some(c => c.pipelineStage === id)) {
      alert("No puedes eliminar una etapa que contiene contactos. Mueve los contactos primero.");
      return;
    }
    setStages(prev => prev.filter(s => s.id !== id));
  };

  const startEditingStage = (stage: PipelineStage) => {
    setEditingStageId(stage.id);
    setTempStageTitle(stage.title);
  };

  const saveStageTitle = (id: string) => {
    if (tempStageTitle.trim()) {
      setStages(prev => prev.map(s => s.id === id ? { ...s, title: tempStageTitle.trim() } : s));
    }
    setEditingStageId(null);
  };

  const filteredContacts = contacts.filter(c => {
    if (channelFilter === 'Todos') return true;
    return c.channel === channelFilter.toLowerCase();
  });

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="p-6 flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Pipeline de Ventas</h2>
          <p className="text-sm text-slate-500">Arrastra los contactos para moverlos entre etapas libremente.</p>
        </div>
        <div className="flex gap-3 relative">
          <button 
            onClick={() => setIsEditingStages(!isEditingStages)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
              isEditingStages ? 'bg-[#989164] text-white border-[#989164]' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Settings className="w-4 h-4" /> {isEditingStages ? 'Finalizar Edición' : 'Gestionar Etapas'}
          </button>

          <button 
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
              showFilterMenu ? 'bg-[#989164]/10 border-[#989164]/20 text-[#989164]' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Filter className="w-4 h-4" /> {channelFilter === 'Todos' ? 'Filtros' : channelFilter}
          </button>
          
          {showFilterMenu && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-30">
              {['Todos', 'WhatsApp', 'Facebook', 'Instagram', 'Gmail'].map(f => (
                <button 
                  key={f}
                  onClick={() => {
                    setChannelFilter(f);
                    setShowFilterMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-x-auto p-6 pt-0 flex gap-6 items-start">
        {stages.map(stage => {
          const stageContacts = filteredContacts.filter(c => c.pipelineStage === stage.id);

          return (
            <div 
              key={stage.id} 
              className="w-72 shrink-0 flex flex-col h-full max-h-full"
            >
              <div className="flex items-center justify-between mb-4 px-1 group">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {editingStageId === stage.id ? (
                    <div className="flex items-center gap-1 w-full">
                      <input 
                        autoFocus
                        value={tempStageTitle}
                        onChange={(e) => setTempStageTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && saveStageTitle(stage.id)}
                        onBlur={() => saveStageTitle(stage.id)}
                        className="text-[10px] font-bold uppercase tracking-wider bg-white border border-[#989164]/30 rounded px-1 py-0.5 w-full outline-none"
                      />
                      <button onClick={() => saveStageTitle(stage.id)} className="text-green-600"><Check className="w-3 h-3" /></button>
                    </div>
                  ) : (
                    <>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider truncate ${stage.color}`}>
                        {stage.title}
                      </span>
                      <span className="text-slate-400 text-xs font-medium">{stageContacts.length}</span>
                    </>
                  )}
                </div>
                
                {isEditingStages && (
                  <div className="flex items-center gap-1 ml-2">
                    <button onClick={() => startEditingStage(stage)} className="text-slate-400 hover:text-[#989164]"><Edit3 className="w-3.5 h-3.5" /></button>
                    <button onClick={() => deleteStage(stage.id)} className="text-slate-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                )}
              </div>
              
              <div 
                className="bg-slate-200/50 rounded-xl p-1.5 flex-1 overflow-y-auto space-y-3 min-h-[200px] transition-colors"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, stage.id)}
              >
                {stageContacts.map(contact => (
                  <div 
                    key={contact.id} 
                    draggable
                    onDragStart={(e) => handleDragStart(e, contact.id)}
                    onDragEnd={handleDragEnd}
                    onClick={() => handleContactClick(contact.id)}
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 cursor-grab active:cursor-grabbing hover:border-[#989164]/30 transition-all group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <img src={contact.avatar} alt={contact.firstName} className="w-6 h-6 rounded-full" />
                        <h4 className="text-sm font-semibold text-slate-800 truncate max-w-[120px]">{contact.firstName} {contact.lastName}</h4>
                      </div>
                      <ChannelIcon channel={contact.channel} />
                    </div>
                    <p className="text-xs text-slate-500 mb-4 line-clamp-2">{contact.notes || 'Sin notas adicionales.'}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700">$1,200.00</span>
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                        <UserIcon className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {isEditingStages && (
          <button 
            onClick={addStage}
            className="w-72 shrink-0 h-12 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center gap-2 text-slate-400 hover:border-[#989164]/40 hover:text-[#989164] transition-all font-medium text-sm"
          >
            <Plus className="w-4 h-4" /> Añadir Etapa
          </button>
        )}
      </div>
    </div>
  );
};

export default PipelineView;
