import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_NVIDIA_API_KEY || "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",
  baseURL: '/api/nvidia/v1',
  dangerouslyAllowBrowser: true,
});

export default function Chatbot() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Welcome to the GKEE Concierge. I can help you track orders, find products, check return policies, or answer any questions. How may I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const newUserMsg = { role: 'user', content: input };
    const newMessages = [...messages, newUserMsg];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
    try {
      const stream = await openai.chat.completions.create({
        model: 'openai/gpt-oss-20b', messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        temperature: 1, top_p: 1, max_tokens: 4096, stream: true,
      });
      for await (const chunk of stream) {
        if (chunk.choices?.[0]?.delta?.content) {
          setMessages(prev => { const u = [...prev]; u[u.length-1] = {...u[u.length-1], content: u[u.length-1].content + chunk.choices[0].delta.content}; return u; });
        }
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => { const u = [...prev]; u[u.length-1] = {...u[u.length-1], content: u[u.length-1].content + '\n\n(Connection error. Please try again.)'}; return u; });
    } finally { setIsLoading(false); }
  };

  return (
    <div className="flex h-screen bg-surface overflow-hidden">
      <aside className="hidden md:flex flex-col h-full w-72 bg-[#091328]/95 backdrop-blur-2xl border-r border-[#40485d]/20 pt-24 pb-8 shrink-0">
        <div className="px-8 mb-10"><h2 className="text-[#dee5ff] text-xl font-bold">GKEE Concierge</h2><p className="text-[#dee5ff]/40 text-sm">Premium Assistant</p></div>
        <nav className="flex-1 space-y-2">
          <div className="text-[#00e3fd] bg-[#1f2b49] rounded-full mx-4 flex items-center gap-4 px-4 py-3"><span className="material-symbols-outlined" style={{fontVariationSettings:"'FILL' 1"}}>forum</span><span className="text-sm font-medium">Concierge</span></div>
          <Link to="/categories" className="text-[#dee5ff]/40 hover:text-[#dee5ff] hover:bg-[#1f2b49]/50 transition-colors mx-4 flex items-center gap-4 px-4 py-3 rounded-full"><span className="material-symbols-outlined">auto_awesome</span><span className="text-sm font-medium">Collection</span></Link>
          <Link to="/tracking" className="text-[#dee5ff]/40 hover:text-[#dee5ff] hover:bg-[#1f2b49]/50 transition-colors mx-4 flex items-center gap-4 px-4 py-3 rounded-full"><span className="material-symbols-outlined">package_2</span><span className="text-sm font-medium">Orders</span></Link>
        </nav>
        <div className="px-8 mt-auto"><div className="p-4 rounded-xl bg-surface-container-high/50 border border-outline-variant/10"><p className="text-xs font-bold text-secondary mb-1">VIP MEMBER</p><p className="text-[10px] text-on-surface-variant leading-tight">Priority support active.</p></div></div>
      </aside>
      <div className="flex-1 flex flex-col relative">
        <header className="fixed top-0 w-full md:relative z-50 bg-[#060e20]/80 backdrop-blur-xl flex justify-between items-center px-6 md:px-8 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/home')} className="md:hidden text-on-surface-variant hover:text-secondary"><span className="material-symbols-outlined">arrow_back</span></button>
            <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-[#834fff] to-[#00e3fd] bg-clip-text text-transparent">GKEE</span>
          </div>
        </header>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-dim/10 blur-[120px] -z-10 rounded-full"></div>
        <div className="flex-1 max-w-5xl mx-auto w-full flex flex-col p-4 md:p-8 overflow-hidden pt-20 md:pt-4">
          <div className="flex items-center gap-4 mb-8 px-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-dim to-secondary flex items-center justify-center shadow-lg"><span className="material-symbols-outlined text-white text-3xl" style={{fontVariationSettings:"'FILL' 1"}}>auto_awesome</span></div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-secondary rounded-full border-4 border-background"></div>
            </div>
            <div><h1 className="text-2xl font-bold tracking-tight text-on-surface">GKEE AI Concierge</h1><span className="text-xs font-medium text-secondary tracking-widest uppercase">Online &bull; Powered by NVIDIA</span></div>
          </div>
          <div className="flex-1 overflow-y-auto space-y-8 pb-8 px-4 hide-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={msg.role === 'user' ? 'flex flex-col items-end gap-2 max-w-[85%] ml-auto' : 'flex gap-4 max-w-[90%]'}>
                {msg.role === 'assistant' && <div className="w-10 h-10 shrink-0 rounded-xl bg-surface-container-high flex items-center justify-center border border-outline-variant/20"><span className="material-symbols-outlined text-secondary text-xl">auto_awesome</span></div>}
                {msg.role === 'user' ? (
                  <div className="bg-surface-container-high/60 glass-panel border border-outline-variant/10 px-6 py-4 rounded-3xl rounded-tr-none shadow-xl"><p className="text-on-surface leading-relaxed font-medium whitespace-pre-wrap">{msg.content}</p></div>
                ) : (
                  <div className="flex flex-col gap-2"><div className="bg-gradient-to-br from-primary-dim to-secondary p-[1.5px] rounded-3xl rounded-tl-none shadow-[0_20px_50px_-20px_rgba(131,79,255,0.4)]"><div className="bg-surface-container-low rounded-3xl rounded-tl-none px-6 py-5 glass-panel"><p className="text-on-surface leading-relaxed whitespace-pre-wrap">{msg.content || (isLoading && idx === messages.length - 1 ? <span className="animate-pulse text-secondary">Thinking...</span> : '')}</p></div></div></div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="mt-auto space-y-4">
            <div className="flex flex-wrap gap-2 px-2 overflow-x-auto pb-2 hide-scrollbar">
              {['Track my order', 'Return Policy', 'Product Recommendations'].map(text => (
                <button key={text} onClick={() => setInput(text)} className="whitespace-nowrap px-5 py-2.5 bg-surface-container-high/40 hover:bg-surface-bright border border-outline-variant/10 rounded-full text-xs font-bold text-on-surface transition-all active:scale-95">{text}</button>
              ))}
            </div>
            <form onSubmit={handleSend} className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-dim/20 to-secondary/20 rounded-3xl blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
              <div className="relative bg-surface-container-highest/60 glass-panel rounded-3xl flex items-center p-2 pr-3 shadow-2xl border border-outline-variant/20 focus-within:border-primary-dim/40 transition-colors">
                <input value={input} onChange={e => setInput(e.target.value)} className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/60 font-medium px-4 py-4 outline-none" placeholder="Type your message..." type="text" />
                <button disabled={isLoading} type="submit" className="bg-gradient-to-r from-primary-dim to-secondary p-4 rounded-2xl text-white shadow-lg active:scale-95 transition-all disabled:opacity-50"><span className="material-symbols-outlined block" style={{fontVariationSettings:"'FILL' 1"}}>send</span></button>
              </div>
            </form>
            <p className="text-center text-[10px] text-on-surface-variant font-medium tracking-widest uppercase opacity-40">AI Concierge powered by GKEE Intelligence & NVIDIA</p>
          </div>
        </div>
      </div>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#091328]/95 backdrop-blur-2xl px-6 py-4 flex justify-around items-center z-50 border-t border-outline-variant/10">
        <Link to="/home" className="flex flex-col items-center gap-1 text-on-surface-variant"><span className="material-symbols-outlined">home</span><span className="text-[10px] font-bold">Home</span></Link>
        <div className="flex flex-col items-center gap-1 text-secondary"><span className="material-symbols-outlined" style={{fontVariationSettings:"'FILL' 1"}}>forum</span><span className="text-[10px] font-bold">Chat</span></div>
        <Link to="/cart" className="flex flex-col items-center gap-1 text-on-surface-variant"><span className="material-symbols-outlined">shopping_cart</span><span className="text-[10px] font-bold">Cart</span></Link>
      </nav>
    </div>
  );
}
