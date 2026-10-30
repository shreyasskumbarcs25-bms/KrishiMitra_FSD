import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User } from 'lucide-react';

const demoResponses = [
  'For tomatoes, water every 2-3 days in warm weather. Keep soil consistently moist.',
  'Pests like aphids can be controlled with neem oil spray and encouraging beneficial insects.',
  'Soil health improves with compost, cover crops, and avoiding over-tilling.',
  'Rotate crops each season to reduce disease buildup and balance nutrients.',
];

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! Ask me anything about irrigation, pests, soil health, or crop care. This is a local demo response.' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    setMessages(m => [...m, { from: 'user', text: input.trim() }]);
    setTimeout(() => {
      setMessages(m => [...m, {
        from: 'bot',
        text: demoResponses[Math.floor(Math.random() * demoResponses.length)] + ' (Demo only — no real AI service connected.)',
      }]);
    }, 600);
    setInput('');
  };

  return (
    <section className="chat-interface" aria-label="AI farming assistant chat">
      <h2><Sparkles size={22} /> AI Farming Assistant</h2>
      <p>Ask questions about irrigation, pests, soil health, and crop care. Responses are demonstration-only.</p>
      <div className="chat-box" aria-live="polite">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.from}`}>
            <div className="avatar" aria-hidden="true">
              {msg.from === 'bot' ? <Sparkles size={16} /> : <User size={16} />}
            </div>
            <div className="bubble">
              <span>{msg.text}</span>
              {msg.from === 'bot' && msg.text.includes('Demo only') && <span className="demo-tag">Demo</span>}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="chat-input-area">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask about irrigation, pests, or soil health..."
          aria-label="Chat message input"
        />
        <button className="btn btn-primary" onClick={send} aria-label="Send message">
          <Send size={18} />
        </button>
      </div>
      <div className="suggested-questions">
        <span>Try: </span>
        {['How do I improve soil health?', 'Best irrigation schedule?', 'Pest control for tomatoes?'].map(q => (
          <button key={q} className="suggest-btn" onClick={() => { setInput(q); }}>{q}</button>
        ))}
      </div>
    </section>
  );
}
