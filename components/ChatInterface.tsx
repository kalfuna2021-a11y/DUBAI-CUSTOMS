
import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, User, Loader2, ThumbsUp, ThumbsDown, 
  Zap, Volume2, VolumeX, Trash2, PhoneCall,
  Activity, Sparkles, ShieldAlert, Search,
  Heart, Target, ChevronLeft, Pause, Anchor,
  ArrowUpRight, Paperclip, FileCheck, X, Keyboard,
  UserPlus, ArrowLeftRight, Copy, Check, Calendar, Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import { Message, PersonaType, AppState, Language } from '../types';
import { PersonaExtended, TRANSLATIONS, PERSONAS } from '../constants';
import { getGeminiResponse, getGeminiResponseStream, generateSpeech, decode, decodeAudioData, getFriendlyErrorMessage } from '../geminiService';
import { PersonaAvatar } from './PersonaAvatar';

interface ChatInterfaceProps {
  persona: PersonaExtended;
  onNavigate: (state: AppState | any) => void;
  onSwitchPersona: (type: PersonaType) => void;
  lang: Language;
}

interface UserTask {
  id: string;
  text: string;
  dueDate: string;
  completed: boolean;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ persona, onNavigate, onSwitchPersona, lang }) => {
  const isEn = lang === Language.EN;
  const t = TRANSLATIONS[lang];
  const initialText = isEn ? persona.phraseEn : persona.phrase;
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const [userTasks, setUserTasks] = useState<UserTask[]>([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);

  // Initialize messages when persona changes
  useEffect(() => {
    const greetingId = `greeting-${persona.id}-${Date.now()}`;
    const text = isEn ? persona.phraseEn : persona.phrase;
    
    // Add a system notice when switching persona if messages already exist
    if (messages.length > 0) {
      setMessages(prev => [
        ...prev, 
        { 
          id: `switch-${Date.now()}`, 
          role: 'system', 
          text: isEn ? `Switched to ${persona.name}` : `تم تحويل الجلسة إلى ${persona.name}`, 
          timestamp: new Date() 
        },
        { id: greetingId, role: 'model', text: text || "", timestamp: new Date() }
      ]);
    } else {
      setMessages([{ id: greetingId, role: 'model', text: text || "", timestamp: new Date() }]);
    }
    
    if (autoSpeak) {
      setTimeout(() => handleSpeak(greetingId, text || ""), 800);
    }
  }, [persona.id, lang]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  const handleSpeak = async (id: string, text: string) => {
    if (playingId === id) { 
      if (currentSourceRef.current) {
        currentSourceRef.current.stop();
        currentSourceRef.current = null;
      }
      setPlayingId(null); 
      return; 
    }
    
    if (currentSourceRef.current) currentSourceRef.current.stop();
    setPlayingId(id);

    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      const base64Audio = await generateSpeech(text, persona.id, lang);
      if (!base64Audio) { setPlayingId(null); return; }
      const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.onended = () => setPlayingId(null);
      currentSourceRef.current = source;
      source.start();
    } catch (err) {
      console.error("Audio playback error:", err);
      setPlayingId(null);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddTask = () => {
    if (!newTaskText.trim()) return;
    setUserTasks(prev => [
      ...prev,
      {
        id: `task-${Date.now()}`,
        text: newTaskText,
        dueDate: newTaskDate,
        completed: false
      }
    ]);
    setNewTaskText('');
    setNewTaskDate('');
  };

  const toggleTask = (id: string) => {
    setUserTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTask = (id: string) => {
    setUserTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    // Initialize AudioContext immediately on user interaction to bypass autoplay restrictions
    if (autoSpeak) {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
    }
    
    const userMessage: Message = { id: `user-${Date.now()}`, role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
      const botId = `bot-${Date.now()}`;
      
      // Add an empty message for the bot that we will fill with chunks
      setMessages(prev => [...prev, { id: botId, role: 'model', text: '', timestamp: new Date() }]);
      
      const stream = await getGeminiResponseStream(input, persona, history, lang);
      let fullText = '';
      
      for await (const chunk of stream) {
        const chunkText = chunk.text || '';
        fullText += chunkText;
        
        setMessages(prev => prev.map(m => 
          m.id === botId ? { ...m, text: fullText } : m
        ));
      }
      
      if (autoSpeak) setTimeout(() => handleSpeak(botId, fullText), 400);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMessage = getFriendlyErrorMessage(error, isEn);
      setMessages(prev => [...prev, { id: `error-${Date.now()}`, role: 'model', text: errorMessage, timestamp: new Date() }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#F8FAFC] overflow-hidden relative">
      {/* Sidebar Control Hub */}
      <div className={`hidden lg:flex w-[400px] bg-white border-${isEn ? 'r' : 'l'} border-gray-100 flex-col shadow-2xl z-20`}>
         <div className="p-8 bg-[#0B2C3D] text-white border-b-[12px] border-[#C9A24D]">
            <div className="flex items-center gap-6 mb-8">
               <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-[#C9A24D] border border-white/20"><Activity size={28} /></div>
               <div><h2 className="text-2xl font-black">{t.controlHub}</h2><p className="text-[9px] font-black text-[#C9A24D] uppercase tracking-widest opacity-60">Dubai Customs Intelligence</p></div>
            </div>
            
            {/* Persona Switcher Section */}
            <div className="bg-black/20 p-4 rounded-3xl mb-6 border border-white/5">
              <h4 className="text-[10px] font-black text-blue-200/50 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <ArrowLeftRight size={14} /> {t.changeAdvisor}
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {[PersonaType.SAIF, PersonaType.SARA].map((pType) => {
                  const p = PERSONAS[pType];
                  const isActive = persona.id === pType;
                  return (
                    <button 
                      key={pType}
                      onClick={() => onSwitchPersona(pType)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${isActive ? 'bg-[#C9A24D] text-[#0B2C3D] shadow-lg scale-105' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
                    >
                      <div className={`w-10 h-10 rounded-xl overflow-hidden border-2 ${isActive ? 'border-[#0B2C3D]' : 'border-white/10 opacity-50'}`}>
                        <PersonaAvatar type={pType} className="w-full h-full" imgClassName="w-full h-full object-cover" />
                      </div>
                      <span className="text-[10px] font-black">{p.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button onClick={() => onNavigate(AppState.VOICE_CALL)} className="w-full bg-[#1FA4A9] text-white py-5 rounded-[2rem] flex items-center justify-center gap-4 font-black text-sm shadow-xl active:scale-95 border-b-[6px] border-[#116e72]">
              <PhoneCall size={20} /> {t.fieldCall}
            </button>
         </div>
         <div className="flex-1 overflow-y-auto p-8 space-y-10">
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-3"><Zap size={18} className="text-[#C9A24D]" /> {t.tasks}</h3>
            {persona.quickTips?.map((tip, i) => (
              <button key={i} onClick={() => setInput(tip)} className="w-full text-start p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-[#1FA4A9] transition-all group flex items-center gap-4">
                 <div className="w-2 h-10 bg-[#1FA4A9] rounded-full opacity-20 group-hover:opacity-100 transition-opacity"></div>
                 <p className="text-sm font-black text-[#0B2C3D]">{tip}</p>
              </button>
            ))}

            {/* User Tasks Section */}
            <div className="mt-10 pt-10 border-t border-gray-100">
              <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-3 mb-6">
                <FileCheck size={18} className="text-[#1FA4A9]" /> مهامي الشخصية
              </h3>
              
              <div className="bg-gray-50 p-4 rounded-3xl mb-6 border border-gray-100">
                <input 
                  type="text" 
                  placeholder="أضف مهمة جديدة..." 
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-[#0B2C3D] outline-none mb-3"
                />
                <div className="flex items-center gap-3">
                  <div className="flex-1 relative">
                    <Calendar size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="date" 
                      value={newTaskDate}
                      onChange={(e) => setNewTaskDate(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl pr-10 pl-4 py-2 text-xs font-bold text-gray-500 outline-none"
                    />
                  </div>
                  <button 
                    onClick={handleAddTask}
                    disabled={!newTaskText.trim()}
                    className="bg-[#0B2C3D] text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-[#1a3d50] transition-colors disabled:opacity-50"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {userTasks.map(task => (
                  <div key={task.id} className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${task.completed ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-white border-gray-200 shadow-sm'}`}>
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 text-transparent hover:border-[#1FA4A9]'}`}
                    >
                      <Check size={14} />
                    </button>
                    <div className="flex-1">
                      <p className={`text-sm font-bold ${task.completed ? 'text-gray-400 line-through' : 'text-[#0B2C3D]'}`}>{task.text}</p>
                      {task.dueDate && (
                        <p className="text-[10px] font-black text-[#C9A24D] mt-1 flex items-center gap-1">
                          <Calendar size={10} /> {task.dueDate}
                        </p>
                      )}
                    </div>
                    <button onClick={() => removeTask(task.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                {userTasks.length === 0 && (
                  <p className="text-xs text-center text-gray-400 font-bold py-4">لا توجد مهام مضافة حالياً</p>
                )}
              </div>
            </div>
         </div>
      </div>

      {/* Main Chat Area */}
      <div ref={scrollRef} className="flex-1 flex flex-col relative bg-[#F8FAFC] overflow-y-auto">
        <div className="sticky top-0 p-8 bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between shadow-sm z-40">
          <div className="flex items-center gap-8">
             <div className={`w-16 h-16 rounded-2xl overflow-hidden border-4 shadow-xl bg-gray-50 p-2 transition-colors ${persona.id === PersonaType.SAIF ? 'border-[#0B2C3D]' : 'border-[#1FA4A9]'}`}>
               <PersonaAvatar type={persona.id} className="w-full h-full" imgClassName="w-full h-full object-contain" />
             </div>
             <div>
                <h2 className="text-3xl font-black text-[#0B2C3D]">{isEn ? persona.name === 'سيف' ? 'Saif' : 'Sara' : persona.name}</h2>
                <div className={`flex items-center gap-2 text-[9px] font-black uppercase tracking-widest mt-1 ${persona.id === PersonaType.SAIF ? 'text-[#0B2C3D]' : 'text-[#1FA4A9]'}`}>
                  <div className={`w-2 h-2 rounded-full animate-pulse ${persona.id === PersonaType.SAIF ? 'bg-[#C9A24D]' : 'bg-green-500'}`}></div>
                  {isEn ? persona.titleEn : persona.title}
                </div>
             </div>
          </div>
          <button onClick={() => setAutoSpeak(!autoSpeak)} className={`flex items-center gap-3 px-6 py-3 rounded-2xl transition-all font-black text-[10px] uppercase border-b-4 ${autoSpeak ? 'bg-[#1FA4A9] text-white border-[#116e72]' : 'bg-gray-100 text-gray-400 border-gray-200'}`}>
            {autoSpeak ? <Volume2 size={18} /> : <VolumeX size={18} />}
            {autoSpeak ? t.voiceActive : t.voiceMute}
          </button>
        </div>

        <div className="flex-1 p-8 md:p-16 space-y-12">
          {messages.map((m) => (
            m.role === 'system' ? (
              <motion.div 
                key={m.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex justify-center"
              >
                <span className="bg-gray-100 text-gray-400 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-gray-200 shadow-inner">
                  {m.text}
                </span>
              </motion.div>
            ) : (
              <motion.div 
                key={m.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={`flex items-start gap-6 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xl border-4 border-white ${m.role === 'user' ? 'bg-[#0B2C3D] text-white' : (persona.id === PersonaType.SAIF ? 'bg-[#0B2C3D] text-[#C9A24D]' : 'bg-[#1FA4A9] text-white')}`}>
                  {m.role === 'user' ? <User size={24} /> : <Anchor size={24} />}
                </div>
                <div className={`max-w-[85%] p-8 rounded-[3rem] shadow-sm relative ${m.role === 'user' ? 'bg-[#0B2C3D] text-white rounded-tr-none' : 'bg-white text-[#0B2C3D] rounded-tl-none border border-gray-100'}`}>
                  <p className="text-lg md:text-xl font-medium leading-relaxed">{m.text}</p>
                  <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleSpeak(m.id, m.text)} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${playingId === m.id ? 'bg-[#C9A24D] text-[#0B2C3D]' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                          {playingId === m.id ? <Pause size={20} /> : <Volume2 size={20} />}
                      </button>
                      <button onClick={() => handleCopy(m.id, m.text)} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${copiedId === m.id ? 'bg-emerald-500 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                          {copiedId === m.id ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                    </div>
                    <span className="text-[8px] font-black opacity-30 uppercase tracking-widest">{m.timestamp.toLocaleTimeString(lang === Language.AR ? 'ar-EG' : 'en-US')}</span>
                  </div>
                </div>
              </motion.div>
            )
          ))}
          {isLoading && (
            <div className="flex items-center gap-4 bg-white px-8 py-4 rounded-full border border-gray-100 shadow-xl w-fit animate-pulse">
               <Loader2 className="animate-spin text-[#1FA4A9]" size={24} />
               <span className="text-sm font-black text-gray-400">{t.analyzing}</span>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 p-8 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC] to-transparent z-40">
          <div className="max-w-6xl mx-auto relative flex items-center gap-4 bg-white p-4 rounded-[3.5rem] shadow-2xl border border-gray-100">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t.askAdvisor}
              className="flex-1 bg-[#F8FAFC] rounded-[2.5rem] pr-8 pl-12 py-5 text-xl outline-none font-black text-[#0B2C3D] shadow-inner placeholder:text-gray-300"
            />
            <button onClick={handleSend} disabled={!input.trim() || isLoading} className={`w-16 h-16 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl disabled:opacity-20 border-b-4 ${persona.id === PersonaType.SAIF ? 'bg-[#0B2C3D] text-[#C9A24D] border-[#071c26]' : 'bg-[#1FA4A9] text-white border-[#116e72]'}`}>
              <Send size={28} className={isEn ? "rotate-0" : "rotate-180"} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
