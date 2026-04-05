import React, { useEffect, useRef, useState } from 'react';
import { sendMessageToServer } from '../services/chatService';

type Message = { role: 'user' | 'bot'; text: string };

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = { role: 'user', text: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await sendMessageToServer(trimmed);
      setMessages((m) => [...m, { role: 'bot', text: reply }]);
    } catch (err: any) {
      setMessages((m) => [...m, { role: 'bot', text: `Error: ${err?.message || 'Failed to get reply'}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section className="max-w-3xl mx-auto my-8 p-4 bg-white dark:bg-gray-900 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-3">Chat with Prajwal</h2>
      <div className="border rounded-md p-4 h-96 overflow-y-auto bg-gray-50 dark:bg-gray-800">
        {messages.length === 0 && <p className="text-sm text-gray-500">Ask me something about my education, skills, projects, or goals.</p>}
        {messages.map((m, idx) => (
          <div key={idx} className={`mb-3 flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'} px-4 py-2 rounded-lg max-w-[80%]`}> 
              <div className="whitespace-pre-wrap">{m.text}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="mb-3">
            <div className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg inline-block">Typing...</div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your question..."
          className="flex-1 px-3 py-2 rounded border bg-white dark:bg-gray-900 dark:border-gray-700"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </section>
  );
};

export default Chat;
