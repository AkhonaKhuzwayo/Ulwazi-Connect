import { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { Send, Compass, HelpCircle, Loader2, Sparkles, User, RefreshCw, Layers, Volume2, VolumeX, Camera, Upload } from 'lucide-react';

interface AiGuideProps {
  initialMessageText?: string;
}

export default function AiGuide({ initialMessageText }: AiGuideProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Sawubona, mntanami! (Greetings, my child!) 

I am your authentic AI Cultural Elder and guide. You may call me Baba Ulwazi or Gogo Ulwazi. I am here to help you study, preserve, and respect Zulu indigenous knowledge systems (Imikhuba neSiko lesiZulu).

Ask me anything regarding:
- **Lobola negotiations** & family delegation protocols
- Bridal rituals like the **Umembeso** & **Umabo** feasts
- Recitation of **Izithakazelo** (Zulu clan praises)
- Spiritual rites such as the **Umlahlankosi** (Buffalo Thorn spirit transport) and **Ukubuyisa**
- Zulu language, traditional governance, or historical origins.

Choose one of our quick suggestions below, or type your search query in Zulu or English!`,
      timestamp: new Date().toISOString()
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [elderAvatar, setElderAvatar] = useState<'baba' | 'gogo'>('baba'); // Choose between Baba (m) or Gogo (f)
  const [currentlySpeakingMsgId, setCurrentlySpeakingMsgId] = useState<string | null>(null);
  
  // Local customizable profile images for Baba and Gogo
  const [babaImage, setBabaImage] = useState<string>(() => {
    return localStorage.getItem('ulwazi_ai_baba_image') || 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&q=80&w=150&h=150';
  });
  const [gogoImage, setGogoImage] = useState<string>(() => {
    return localStorage.getItem('ulwazi_ai_gogo_image') || 'https://images.unsplash.com/photo-1561677843-39dee7a319ca?auto=format&fit=crop&q=80&w=150&h=150';
  });

  const babaInputRef = useRef<HTMLInputElement>(null);
  const gogoInputRef = useRef<HTMLInputElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const handleImageUpload = (file: File, type: 'baba' | 'gogo') => {
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      alert("Image is too large. Please select an image under 2.5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        if (type === 'baba') {
          setBabaImage(dataUrl);
          localStorage.setItem('ulwazi_ai_baba_image', dataUrl);
        } else {
          setGogoImage(dataUrl);
          localStorage.setItem('ulwazi_ai_gogo_image', dataUrl);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // Stop speaking if component unmounts
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setCurrentlySpeakingMsgId(null);
  };

  const speakMessage = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      return;
    }

    if (currentlySpeakingMsgId === msgId) {
      stopSpeaking();
      return;
    }

    // Cancel anything speaking right now to prevent overlay glitches
    window.speechSynthesis.cancel();

    // Clean formatting, lists, dynamic markdown, and emojis to prevent synthesizer stutters
    let cleanSpeech = text
      .replace(/^[-\s*+•]+\s*/gm, '') // remove line-starting bullet characters or dashes
      .replace(/^\d+\.\s*/gm, '') // remove line-starting numbers
      .replace(/[*#_`~]/g, '') // remove markdown indicators
      .replace(/\[.*?\]/g, '') // remove bracketed text
      .replace(/\(.*?\)/g, '') // remove parenthesized details
      .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '') // strip all emojis
      .replace(/R\s?(\d+)/g, '$1 Rands') // pronounce currency like "850 Rands"
      .trim();

    // Fallback if cleaning made the text empty
    if (!cleanSpeech) {
      cleanSpeech = "Yebo, my child.";
    }

    const utterance = new SpeechSynthesisUtterance(cleanSpeech);
    
    // Balanced premium conversational rates. Storytelling elder cadence:
    utterance.rate = 0.86; 
    utterance.pitch = elderAvatar === 'baba' ? 0.90 : 1.04; 

    // Simple language checker for Zulu vocabularies and words
    const checkIsZulu = (txt: string): boolean => {
      const zuluKeywords = [
        'yebo', 'sawubona', 'unkani', 'izithakazelo', 'isidwaba', 'isicholo',
        'baba', 'gogo', 'ubuntu', 'ulwazi', 'umkhongi', 'abaphansi', 'amadlozi',
        'umembeso', 'umbondo', 'umabo', 'ukucela', 'inkosikazi', 'mkhulu',
        'ndlovu', 'dlamini', 'khumalo', 'mthembu', 'zungu', 'bhaca', 'xosa', 'sotho',
        'ezomshado', 'indlela', 'ngiyabonga', 'kahle', 'sala', 'hamba'
      ];
      const matchCount = zuluKeywords.filter(k => txt.toLowerCase().includes(k)).length;
      const englishGrammar = ['the ', ' and ', ' with ', ' about ', ' this is ', ' you should ', ' we can '];
      const hasEnglishGrammar = englishGrammar.some(g => txt.toLowerCase().includes(g));
      
      return matchCount > 1 || (matchCount > 0 && !hasEnglishGrammar);
    };

    const isZuluText = checkIsZulu(cleanSpeech);
    const voices = window.speechSynthesis.getVoices();
    let desiredVoice: SpeechSynthesisVoice | undefined = undefined;

    if (isZuluText) {
      // 1. Look for native Zulu voices
      desiredVoice = voices.find(v => {
        const lang = v.lang.toLowerCase();
        return lang.startsWith('zu') || lang === 'zu-za';
      });

      // 2. Fall back to South African English (en-ZA) which is brilliant for Zulu vocabulary and beautiful local rhythm/accent
      if (!desiredVoice) {
        desiredVoice = voices.find(v => {
          const lang = v.lang.toLowerCase();
          const name = v.name.toLowerCase();
          return (lang.includes('za') || lang.includes('en-za') || name.includes('south africa') || name.includes('zulu')) &&
                 (elderAvatar === 'baba' ? (name.includes('male') || name.includes('david') || name.includes('premium')) : (name.includes('female') || name.includes('hazel') || name.includes('zira') || name.includes('samantha') || name.includes('premium')));
        }) || voices.find(v => {
          const lang = v.lang.toLowerCase();
          return lang.includes('za') || lang.includes('en-za') || v.name.toLowerCase().includes('south africa');
        });
      }
    } else {
      // English text: provide a highly fluent, articulate English accent
      const isMale = elderAvatar === 'baba';
      
      const genderMatch = (v: SpeechSynthesisVoice) => {
        const name = v.name.toLowerCase();
        if (isMale) {
          return name.includes('male') || name.includes('david') || name.includes('daniel') || name.includes('george') || name.includes('google us english') || name.includes('google uk english male');
        } else {
          return name.includes('female') || name.includes('samantha') || name.includes('hazel') || name.includes('zira') || name.includes('susan') || name.includes('google uk english female');
        }
      };

      // Rank A: High quality South African voice matching gender (for natural African rhythm)
      desiredVoice = voices.find(v => {
        const lang = v.lang.toLowerCase();
        return (lang.includes('za') || lang.includes('en-za')) && genderMatch(v);
      });

      // Rank B: Fluent British/UK English voice matching gender (very storytelling-focused and highly articulate)
      if (!desiredVoice) {
        desiredVoice = voices.find(v => {
          const lang = v.lang.toLowerCase();
          const name = v.name.toLowerCase();
          return (lang.includes('gb') || lang.includes('en-gb') || name.includes('uk') || name.includes('united kingdom') || name.includes('great britain')) && genderMatch(v);
        });
      }

      // Rank C: Premium US English voice matching gender
      if (!desiredVoice) {
        desiredVoice = voices.find(v => {
          const lang = v.lang.toLowerCase();
          const name = v.name.toLowerCase();
          return (lang.includes('us') || lang.includes('en-us') || name.includes('united states') || name.includes('natural') || name.includes('premium')) && genderMatch(v);
        });
      }

      // Rank D: Any matching gender voice
      if (!desiredVoice) {
        desiredVoice = voices.find(genderMatch);
      }
    }

    // Fallback to local South African or standard voice if nothing has matched yet
    if (!desiredVoice && voices.length > 0) {
      desiredVoice = voices.find(v => v.lang.toLowerCase().includes('za')) || voices[0];
    }

    if (desiredVoice) {
      utterance.voice = desiredVoice;
    }

    utterance.onend = () => {
      setCurrentlySpeakingMsgId(null);
    };

    utterance.onerror = () => {
      setCurrentlySpeakingMsgId(null);
    };

    setCurrentlySpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  // Trigger quick question selection when landing on active search states
  useEffect(() => {
    if (initialMessageText) {
      handleSend(initialMessageText);
    }
  }, [initialMessageText]);

  // Keep chat scrolled down
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const speech = (textToSend || inputText).trim();
    if (!speech) return;

    if (!textToSend) {
      setInputText('');
    }

    const userMsg: Message = {
      id: `msg-${Date.now()}-u`,
      sender: 'user',
      text: speech,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/cultural-guide', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: speech,
          history: messages // Pass conversational history to keep thread memory alive!
        })
      });

      const data = await response.json();
      
      if (response.ok && data.text) {
        const aiMsg: Message = {
          id: `msg-${Date.now()}-ai`,
          sender: 'ai',
          text: data.text,
          timestamp: data.timestamp || new Date().toISOString()
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error(data.error || 'Server error occured parsing Gemini payload.');
      }
    } catch (err: any) {
      console.error(err);
      const errorMsg: Message = {
        id: `msg-${Date.now()}-err`,
        sender: 'ai',
        text: `Error: Unable to connect with the Elder Wisdom pipeline. Details: ${err?.message || 'Check connection'}. If the server is offline or the GEMINI_API_KEY is missing, you can review the simulated guidance.`,
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear your current conversation history?')) {
      stopSpeaking();
      setMessages([
        {
          id: 'welcome-reset',
          sender: 'ai',
          text: `Amasiko ethu aselondoloziwe! (Our culture is safeguarded!)

I have reset our message record. What ancestral or protocol questions are on your heart today, my child? Ask in English or isiZulu.`,
          timestamp: new Date().toISOString()
        }
      ]);
    }
  };

  const suggestions = [
    { label: 'Negotiation Fees', text: 'Explain the "Imvulamlomo" fee and what it represents during Lobola negotiations.' },
    { label: 'Tragings Sub-families', text: 'Explain how two people sharing surname might verify kinship via Izithakazelo praises.' },
    { label: 'Buffalo Thorn Leaf', text: 'What is the role of Umlahlankosi leaf branch when gathering spirit of bereaved?' },
    { label: 'Lobola Draft Letter isizulu', text: 'Yenza usonshiya omuhle wencwadi yokucela usuku lwe Lobola (Draft Zulu wedding request letter).' }
  ];

  return (
    <div className="grid lg:grid-cols-4 gap-4 h-[calc(100vh-120px)] min-h-[580px] items-stretch font-sans">
      
      {/* Sidebar: Advisor Selection & Quick suggestions */}
      <div className="lg:col-span-1 bg-white p-3.5 rounded-2xl border border-natural-border flex flex-col justify-between gap-4 overflow-y-auto">
        <div className="space-y-4">
          
          {/* Avatar Choice Block */}
          <div className="space-y-2">
            <h3 className="text-[10px] font-mono uppercase tracking-wider text-natural-moss/70 font-semibold">Choose Advisor Figure</h3>
            
            <div className="grid grid-cols-2 gap-1.5">
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setElderAvatar('baba');
                  }}
                  className={`p-2.5 rounded-xl border transition-all text-center flex flex-col items-center gap-1 cursor-pointer w-full h-[105px] justify-between group ${
                    elderAvatar === 'baba'
                      ? 'bg-natural-cream/70 border-natural-ochre text-natural-dark shadow-sm'
                      : 'bg-natural-paper border-transparent text-natural-text hover:bg-natural-cream'
                  }`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleImageUpload(file, 'baba');
                  }}
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-natural-border bg-natural-paper flex items-center justify-center relative group-hover:scale-105 transition-transform">
                    <img
                      referrerPolicy="no-referrer"
                      src={babaImage}
                      alt="Baba Ulwazi"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Camera size={10} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="font-bold text-[10px] font-serif line-clamp-1">Baba Ulwazi</div>
                    <span className="text-[7.5px] text-natural-text/60 leading-none">Patriarch Advisor</span>
                  </div>
                </button>
                
                <div className="flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); babaInputRef.current?.click(); }}
                    className="text-[7.5px] font-mono text-natural-ochre hover:bg-natural-ochre/10 p-0.5 px-1 rounded border border-natural-border/50 font-bold transition-all"
                  >
                    Upload
                  </button>
                  {babaImage !== 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&q=80&w=150&h=150' && (
                    <button
                      type="button"
                      onClick={(e) => { 
                        e.stopPropagation(); 
                        setBabaImage('https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&q=80&w=150&h=150');
                        localStorage.removeItem('ulwazi_ai_baba_image');
                      }}
                      className="text-[7.5px] font-mono text-red-600 hover:bg-red-50 p-0.5 px-1 rounded border border-red-200/50"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setElderAvatar('gogo');
                  }}
                  className={`p-2.5 rounded-xl border transition-all text-center flex flex-col items-center gap-1 cursor-pointer w-full h-[105px] justify-between group ${
                    elderAvatar === 'gogo'
                      ? 'bg-natural-cream/70 border-natural-ochre text-natural-dark shadow-sm'
                      : 'bg-natural-paper border-transparent text-natural-text hover:bg-natural-cream'
                  }`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleImageUpload(file, 'gogo');
                  }}
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-natural-border bg-natural-paper flex items-center justify-center relative group-hover:scale-105 transition-transform">
                    <img
                      referrerPolicy="no-referrer"
                      src={gogoImage}
                      alt="Gogo Ulwazi"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Camera size={10} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="font-bold text-[10px] font-serif line-clamp-1">Gogo Ulwazi</div>
                    <span className="text-[7.5px] text-natural-text/60 leading-none">Matriarch Expert</span>
                  </div>
                </button>

                <div className="flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); gogoInputRef.current?.click(); }}
                    className="text-[7.5px] font-mono text-natural-ochre hover:bg-natural-ochre/10 p-0.5 px-1 rounded border border-natural-border/50 font-bold transition-all"
                  >
                    Upload
                  </button>
                  {gogoImage !== 'https://images.unsplash.com/photo-1561677843-39dee7a319ca?auto=format&fit=crop&q=80&w=150&h=150' && (
                    <button
                      type="button"
                      onClick={(e) => { 
                        e.stopPropagation(); 
                        setGogoImage('https://images.unsplash.com/photo-1561677843-39dee7a319ca?auto=format&fit=crop&q=80&w=150&h=150');
                        localStorage.removeItem('ulwazi_ai_gogo_image');
                      }}
                      className="text-[7.5px] font-mono text-red-600 hover:bg-red-50 p-0.5 px-1 rounded border border-red-200/50"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Hidden native input files for profile images */}
            <input 
              type="file"
              ref={babaInputRef}
              accept="image/*"
              className="hidden"
              onChange={(e) => { const file = e.target.files?.[0]; if (file) handleImageUpload(file, 'baba'); }}
            />
            <input 
              type="file"
              ref={gogoInputRef}
              accept="image/*"
              className="hidden"
              onChange={(e) => { const file = e.target.files?.[0]; if (file) handleImageUpload(file, 'gogo'); }}
            />
          </div>

          <hr className="border-natural-border/35" />

          {/* Text-to-Speech Custom Audio Controls */}
          <div className="space-y-2 p-2.5 bg-natural-paper/40 rounded-xl border border-natural-border/30">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-natural-moss/70 flex items-center gap-1">
              <Volume2 size={11} className="text-natural-ochre" />
              <span>Voice Controls</span>
            </h4>
            <div className="space-y-1.5">
              <p className="text-[10px] text-natural-text/75 leading-relaxed font-sans">
                Click the <b className="text-natural-ochre">“Listen Elder”</b> button under responses once inside your headphones.
              </p>
              {currentlySpeakingMsgId && (
                <button
                  onClick={stopSpeaking}
                  className="w-full py-1 bg-red-50 hover:bg-red-100/85 text-red-600 border border-red-200 rounded-lg text-[9px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <VolumeX size={9} />
                  <span>Silence Elder Guide</span>
                </button>
              )}
            </div>
          </div>

          <hr className="border-natural-border/35" />

          {/* Quick suggestions panel */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-natural-moss/70">Quick Inquiries</h4>
            <div className="space-y-1.5">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(sug.text)}
                  className="w-full text-left p-2 rounded-xl border border-natural-border/30 bg-natural-paper/50 hover:bg-natural-cream hover:border-natural-ochre/40 text-[11px] text-natural-text transition-all font-medium flex items-start gap-1 cursor-pointer leading-tight"
                >
                  <Compass size={11} className="text-natural-ochre shrink-0 mt-0.5" />
                  <span>{sug.label}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        <div>
          <button
            onClick={handleClearHistory}
            className="w-full py-1.5 bg-natural-paper hover:bg-natural-cream text-natural-text hover:text-natural-dark border border-natural-border rounded-xl text-[11px] font-semibold transition-all inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            <RefreshCw size={11} />
            <span>Reset Guidance Record</span>
          </button>
        </div>

      </div>

      {/* Main Column: Immersive Chat Canvas Workspace */}
      <div className="lg:col-span-3 bg-white rounded-2xl border border-natural-border flex flex-col justify-between overflow-hidden relative shadow-sm">
        
        {/* Chat Header Status Strip */}
        <div className="bg-natural-dark text-natural-cream p-4 border-b border-natural-moss/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-natural-ochre bg-natural-paper">
                <img
                  referrerPolicy="no-referrer"
                  src={
                    elderAvatar === 'baba'
                      ? babaImage
                      : gogoImage
                  }
                  alt="Elder Companion Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-natural-dark" />
            </div>
            <div>
              <div className="font-bold text-sm flex items-center gap-1 font-serif">
                <span>{elderAvatar === 'baba' ? 'Baba Ulwazi' : 'Gogo Ulwazi'}</span>
                <Sparkles size={12} className="text-natural-sand" />
              </div>
              <p className="text-[10px] text-natural-cream/60">Zulu Heritage Companion • Active</p>
            </div>
          </div>
             <div className="text-[11px] font-mono p-1 px-2 bg-natural-dark/50 text-natural-sand rounded border border-natural-moss/25">
            Powered by Gemini
          </div>
        </div>

        {/* Chat Area Scrollbox */}
        <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 bg-natural-paper/30">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div 
                key={msg.id} 
                className={`flex gap-2 max-w-[92%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Bubble Icon background */}
                <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs border font-serif overflow-hidden ${
                  isUser 
                    ? 'bg-natural-ochre text-white border-transparent font-sans' 
                    : elderAvatar === 'baba' 
                      ? 'bg-natural-cream text-natural-dark border-natural-border' 
                      : 'bg-natural-dark text-natural-cream border-natural-moss/20'
                }`}>
                  {isUser ? <User size={12} /> : (
                    <img
                      referrerPolicy="no-referrer"
                      src={elderAvatar === 'baba' ? babaImage : gogoImage}
                      alt="Elder Companion Mini Avatar"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Bubble Text */}
                <div className="relative flex flex-col gap-0.5 max-w-full">
                  <div className={`p-3 md:p-3.5 rounded-2xl text-[12px] md:text-[13.5px] leading-relaxed shadow-sm block whitespace-pre-wrap ${
                    isUser 
                      ? 'bg-natural-ochre text-white rounded-tr-none' 
                      : 'bg-white text-natural-dark border border-natural-border/60 rounded-tl-none font-sans'
                  }`}>
                    {msg.text}

                    {/* Simple volume triggers inside message content for non-users */}
                    {!isUser && (
                      <div className="mt-2.5 pt-2 border-t border-natural-border/25 flex items-center justify-between gap-4">
                        <span className="text-[9px] text-natural-text/50 font-mono">
                          {currentlySpeakingMsgId === msg.id ? '● Wise voice playing...' : 'Elder audio available'}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakMessage(msg.id, msg.text)}
                          className={`flex items-center gap-1 p-0.5 px-2 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${
                            currentlySpeakingMsgId === msg.id 
                              ? 'bg-amber-100 text-amber-800 border border-amber-200 animate-pulse' 
                              : 'bg-natural-paper hover:bg-natural-cream text-natural-ochre border border-natural-border shadow-sm'
                          }`}
                          title="Hear traditional audio narration"
                        >
                          {currentlySpeakingMsgId === msg.id ? <VolumeX size={10} className="text-red-500" /> : <Volume2 size={10} />}
                          <span>{currentlySpeakingMsgId === msg.id ? 'Silence Track' : 'Listen Elder'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Loading Animation Bubble */}
          {isLoading && (
            <div className="flex gap-2 max-w-[88%]">
              <div className="w-7 h-7 rounded-full bg-natural-paper border border-natural-border shrink-0 flex items-center justify-center text-xs animate-spin text-natural-ochre">
                <Loader2 size={12} />
              </div>
              <div className="p-3 rounded-2xl bg-white text-natural-text/60 border border-natural-border/60 rounded-tl-none text-[12px] flex items-center gap-2">
                <Loader2 size={12} className="animate-spin text-natural-ochre" />
                <span>The Elder is consulting the lineage records...</span>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Input Text Form */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 border-t border-natural-border bg-white flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask Baba or Gogo (e.g., 'What happens when preparing for Umembeso?')..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            className="flex-1 p-2.5 bg-natural-paper/40 border border-natural-border rounded-xl text-xs sm:text-[13px] focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark"
          />
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="p-2.5 bg-natural-ochre hover:bg-natural-moss text-white rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Send size={14} />
          </button>
        </form>

      </div>

    </div>
  );
}
