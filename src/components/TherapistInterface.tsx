import React, { useState } from 'react';
import { PauseIcon, MessageSquareIcon, BookOpenIcon, BarChart3Icon, SettingsIcon } from 'lucide-react';
import { Navigation } from './Navigation';
type TherapistInterfaceProps = {
  language: string;
  onNavigate: (page: string) => void;
};
export function TherapistInterface({
  language,
  onNavigate
}: TherapistInterfaceProps) {
  const [isListening, setIsListening] = useState(false);
  const [conversation, setConversation] = useState<{
    text: string;
    isUser: boolean;
  }[]>([{
    text: 'Hello! How are you feeling today?',
    isUser: false
  }]);
  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate user speaking after a delay
      setTimeout(() => {
        setConversation([...conversation, {
          text: "I'm feeling a bit anxious today.",
          isUser: true
        }]);
        // Simulate AI response after another delay
        setTimeout(() => {
          setConversation(current => [...current, {
            text: "I understand that feeling anxious can be difficult. Could you tell me more about what's making you feel this way?",
            isUser: false
          }]);
          setIsListening(false);
        }, 2000);
      }, 3000);
    }
  };
  return <div className="flex flex-col h-full">
      <div className="flex-1 flex flex-col">
        {/* Avatar and video call interface */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-4 flex-1 flex flex-col">
          <div className="bg-teal-700 text-white py-2 px-4 flex justify-between items-center">
            <span>Therapy Session</span>
            <span className="text-xs bg-teal-600 px-2 py-1 rounded-full">
              Live
            </span>
          </div>
          <div className="flex-1 flex flex-col p-4">
            <div className="flex-1 flex items-center justify-center mb-4">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="AI Therapist Avatar" className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-lg" />
                {isListening && <div className="absolute bottom-0 right-0 bg-red-500 text-white p-2 rounded-full animate-pulse">
                    <div size={16} />
                  </div>}
              </div>
            </div>
            {/* Conversation history */}
            <div className="bg-gray-50 rounded-lg p-3 h-40 overflow-y-auto mb-4">
              {conversation.map((message, index) => <div key={index} className={`mb-2 ${message.isUser ? 'text-right' : ''}`}>
                  <span className={`inline-block rounded-lg px-3 py-2 text-sm ${message.isUser ? 'bg-teal-100 text-teal-800' : 'bg-white border border-gray-200 text-slate-700'}`}>
                    {message.text}
                  </span>
                </div>)}
            </div>
            {/* Voice controls */}
            <div className="flex justify-center">
              <button onClick={toggleListening} className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-colors ${isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-teal-600 hover:bg-teal-700'} text-white`}>
                {isListening ? <PauseIcon size={24} /> : <div size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Navigation onNavigate={onNavigate} />
    </div>;
}