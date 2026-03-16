
import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, Mic, MicOff, Volume2, Bot, Loader2, 
  ShieldCheck, Gavel, Radio, Globe, Zap, AudioLines,
  AlertCircle, X, CheckCircle2, History, Lock, Shield,
  MessageSquare, User, Terminal, ArrowDownRight, Headphones, Activity,
  PhoneOff, Signal, Waves, Banknote
} from 'lucide-react';
import { PersonaExtended, UNIFIED_CUSTOMS_LAW, VIOLATIONS_MATRIX_DATA, HR_FAQ_DATA, CUSTOMS_FEES_DATA } from '../constants';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { encode, decode, decodeAudioData } from '../geminiService';
import { PersonaType } from '../types';
import { PersonaAvatar } from './PersonaAvatar';

interface VoiceCallUIProps {
  persona: PersonaExtended;
  onClose: () => void;
}

type CallStatus = 'connecting' | 'active' | 'error' | 'ended';

export const VoiceCallUI: React.FC<VoiceCallUIProps> = ({ persona, onClose }) => {
  const [status, setStatus] = useState<CallStatus>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const [timer, setTimer] = useState(0);
  const [finalDuration, setFinalDuration] = useState<number>(0);
  const [currentOutputTranscription, setCurrentOutputTranscription] = useState('');
  const [currentInputTranscription, setCurrentInputTranscription] = useState('');

  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  useEffect(() => {
    let interval: any;
    if (status === 'active') interval = setInterval(() => setTimer(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, [status]);

  const handleHangUp = () => {
    if (sessionRef.current) sessionRef.current.close();
    setFinalDuration(timer);
    setStatus('ended');
    if (status === 'connecting') onClose();
  };

  useEffect(() => {
    const startSession = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        audioContextRef.current = outputCtx;

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        const isSaif = persona.id === PersonaType.SAIF;
        const greeting = isSaif 
          ? `حياك الله يا زميلي، معك ${persona.name}. كيف أساعدك في الميدان أو في مصفوفة الغرامات؟`
          : `يا هلا فيك يا زميلي، معك أختك ${persona.name}. تفضل وش اللي شاغل بالك بخصوص الموارد البشرية أو سياسات السعادة؟`;

        const violationsContext = VIOLATIONS_MATRIX_DATA.map(v => `${v.violation}: ${v.fine}`).join(', ');
        const hrContext = HR_FAQ_DATA.map(h => `${h.question}: ${h.answer}`).join(', ');

        const systemInstruction = `
          أنت الآن في وضع "الاتصال الميداني المباشر" بصفتك ${persona.name}.
          قواعد المكالمة:
          1. تحدث بلهجة إماراتية بيضاء مهنية جداً ومختصرة.
          2. مرجعك القانوني: ${UNIFIED_CUSTOMS_LAW.map(l => l.title).join(', ')}.
          3. مرجع الغرامات: ${violationsContext}.
          4. مرجع الموارد البشرية: ${hrContext}.
          5. إذا سأل الموظف عن حقوقه الوظيفية (إجازات، نقل، ساعات رضاعة)، أجب بدقة بناءً على السياق.
          6. إذا سأل عن مخالفات جمركية، كن حازماً ودقيقاً في الغرامات.
          7. ابدأ بـ: "${greeting}".
        `;

        const sessionPromise = ai.live.connect({
          model: 'gemini-2.5-flash-native-audio-preview-12-2025',
          callbacks: {
            onopen: () => {
              setStatus('active');
              const audioSource = inputCtx.createMediaStreamSource(stream);
              const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
              scriptProcessor.onaudioprocess = (e) => {
                if (isMuted || status !== 'active') return;
                const inputData = e.inputBuffer.getChannelData(0);
                const l = inputData.length;
                const int16 = new Int16Array(l);
                for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
                const pcmBlob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
                sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
              };
              audioSource.connect(scriptProcessor);
              scriptProcessor.connect(inputCtx.destination);
            },
            onmessage: async (message: LiveServerMessage) => {
              if (message.serverContent?.outputTranscription) setCurrentOutputTranscription(prev => prev + message.serverContent!.outputTranscription!.text);
              if (message.serverContent?.inputTranscription) setCurrentInputTranscription(prev => prev + message.serverContent!.inputTranscription!.text);
              if (message.serverContent?.turnComplete) { setCurrentOutputTranscription(''); setCurrentInputTranscription(''); }

              const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
              if (base64Audio && status === 'active') {
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
                const audioBuffer = await decodeAudioData(decode(base64Audio), outputCtx, 24000, 1);
                const source = outputCtx.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(outputCtx.destination);
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += audioBuffer.duration;
                sourcesRef.current.add(source);
              }
            },
            onerror: () => setStatus('error'),
            onclose: () => setStatus('ended')
          },
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: isSaif ? 'Charon' : 'Kore' } } },
            systemInstruction,
            outputAudioTranscription: {},
            inputAudioTranscription: {}
          }
        });
        sessionRef.current = await sessionPromise;
      } catch (err) { setStatus('error'); }
    };
    startSession();
    return () => { if (sessionRef.current) sessionRef.current.close(); };
  }, [persona]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  if (status === 'ended') {
    return (
      <div className="fixed inset-0 z-[100] bg-[#0B2C3D] text-white flex flex-col items-center justify-center p-6 animate-fade-in">
        <div className="bg-white/5 p-12 rounded-[4rem] border border-white/10 flex flex-col items-center text-center max-w-md w-full backdrop-blur-xl">
           <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-8 text-green-500 border-4 border-green-500/30">
              <CheckCircle2 size={64} />
           </div>
           <h2 className="text-3xl font-black mb-2">انتهت المكالمة الاستشارية</h2>
           <p className="text-gray-400 font-bold mb-8 uppercase tracking-widest text-[10px]">Secure Intel Link Decoupled</p>
           <div className="grid grid-cols-2 gap-4 w-full mb-10 text-center">
              <div className="bg-white/5 p-4 rounded-2xl">
                <p className="text-[9px] text-gray-500 uppercase mb-1">المدة</p>
                <p className="text-xl font-black text-[#C9A24D]">{formatTime(finalDuration || timer)}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl">
                <p className="text-[9px] text-gray-500 uppercase mb-1">النوع</p>
                <p className="text-xl font-black text-[#1FA4A9]">مشفر</p>
              </div>
           </div>
           <button onClick={onClose} className="w-full bg-[#1FA4A9] text-white py-5 rounded-[1.8rem] font-black text-lg shadow-xl">إغلاق الجلسة</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-[#0B2C3D] text-white flex flex-col animate-fade-in overflow-hidden font-tajawal">
      <div className="absolute inset-0 pointer-events-none opacity-20">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle,#1FA4A9_0%,transparent_70%)] animate-pulse"></div>
      </div>

      <div className="p-8 flex items-center justify-between z-30 bg-black/30 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-[#1FA4A9]/20 rounded-2xl flex items-center justify-center border border-[#1FA4A9]/30 relative overflow-hidden">
              <Activity size={24} className="text-[#1FA4A9] animate-pulse" />
           </div>
           <div>
              <div className="flex items-center gap-2">
                 <Signal size={12} className="text-green-500" />
                 <span className="text-[11px] font-black uppercase tracking-widest">قناة صوتية مؤمنة</span>
              </div>
              <p className="text-[9px] font-bold text-gray-400 mt-0.5">DUBAI CUSTOMS INTEL LINK</p>
           </div>
        </div>
        <div className="bg-black/40 px-6 py-2 rounded-2xl border border-white/5 flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
           <span className="text-xl font-black text-[#C9A24D]">{formatTime(timer)}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-12 px-8 relative z-10">
        <div className="relative">
          <div className={`w-64 h-64 md:w-80 md:h-80 rounded-[5rem] overflow-hidden border-8 transition-all duration-1000 shadow-[0_0_100px_rgba(31,164,169,0.3)] bg-white p-8 flex items-center justify-center ${status === 'active' ? 'border-[#1FA4A9] scale-105' : 'border-gray-700 grayscale opacity-40'}`}>
            <PersonaAvatar type={persona.id} className="w-full h-full" imgClassName="w-full h-full object-contain" />
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#0B2C3D] px-6 py-2 rounded-2xl border-4 border-[#1FA4A9] shadow-2xl">
             <Bot size={20} className="text-[#C9A24D]" />
             <span className="text-sm font-black uppercase tracking-widest">{persona.name} (LIVE)</span>
          </div>
        </div>

        <div className="text-center space-y-6 max-w-2xl w-full">
          <h3 className="text-4xl font-black tracking-tight">{persona.name}</h3>
          <div className="h-28 flex items-center justify-center text-center px-10">
             {currentOutputTranscription ? (
               <p className="text-2xl font-black text-[#C9A24D] leading-relaxed italic animate-fade-in line-clamp-2">"{currentOutputTranscription}"</p>
             ) : (
               <div className="flex flex-col items-center gap-2 opacity-50">
                  <Waves size={24} className="text-gray-400 animate-pulse" />
                  <p className="text-xs font-black text-gray-500 uppercase tracking-widest">تحدث الآن، {persona.name} يستمع لطلبك...</p>
               </div>
             )}
          </div>
        </div>
      </div>

      <div className="p-12 pb-20 flex items-center justify-center gap-10 md:gap-20 z-30 bg-gradient-to-t from-black/60 to-transparent">
        <button onClick={() => setIsMuted(!isMuted)} className={`w-20 h-20 rounded-[3rem] flex items-center justify-center transition-all border-4 ${isMuted ? 'bg-red-500 border-red-400 shadow-[0_0_40px_rgba(239,68,68,0.4)]' : 'bg-white/5 border-white/20 hover:bg-white/10'}`}>
          {isMuted ? <MicOff size={32} /> : <Mic size={32} />}
        </button>

        <button onClick={handleHangUp} className="w-28 h-28 bg-red-600 rounded-[4rem] flex items-center justify-center transition-all hover:bg-red-700 active:scale-95 shadow-[0_20px_60px_rgba(220,38,38,0.5)] border-4 border-red-500 group">
          <PhoneOff size={44} className="group-hover:rotate-12 transition-transform" />
        </button>

        <button className="w-20 h-20 bg-white/5 rounded-[3rem] flex items-center justify-center border-4 border-white/20">
          <Volume2 size={32} />
        </button>
      </div>
    </div>
  );
};
