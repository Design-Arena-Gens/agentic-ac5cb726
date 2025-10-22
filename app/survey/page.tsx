'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Send } from 'lucide-react';

interface Message {
  text: string;
  isUser: boolean;
}

export default function Survey() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [messages, setMessages] = useState<Message[]>([
    { text: "What habit do you want to quit?", isUser: false }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [answers, setAnswers] = useState<string[]>([]);

  const questions = [
    "What habit do you want to quit?",
    "Since when have you had this habit?",
    "Do you get frustrated with yourself afterwards?",
    "How many times have you tried to quit?",
    "Could you tell your parents about this habit?",
    "If this habit continues for 1 more year, what will break?"
  ];

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessages = [
      ...messages,
      { text: inputValue, isUser: true }
    ];

    const newAnswers = [...answers, inputValue];
    setAnswers(newAnswers);
    setMessages(newMessages);
    setInputValue('');

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setMessages([
          ...newMessages,
          { text: questions[currentQuestion + 1], isUser: false }
        ]);
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setMessages([
          ...newMessages,
          { text: "You think you're in control, but your habit is controlling you.", isUser: false },
          { text: "It's time to take back your power. Let's unlock your freedom.", isUser: false }
        ]);
        setTimeout(() => {
          router.push('/pricing');
        }, 3000);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black opacity-90"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-10 top-0 right-0 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-10 bottom-0 left-0 animate-pulse"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col max-w-2xl w-full mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Let's understand your journey</h1>
          <p className="text-gray-400 mt-2">Be honest. This is for you.</p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 mb-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs md:max-w-md px-6 py-4 rounded-2xl ${
                  message.isUser
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                    : 'card-dark text-gray-200'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <div className="card-dark p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your answer..."
              className="flex-1 px-4 py-3 bg-black/40 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
            />
            <button
              onClick={handleSend}
              className="btn-primary px-6"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
