import React from 'react';
import { LanguageSelector } from './LanguageSelector';
type WelcomePageProps = {
  onStart: () => void;
  onLanguageChange: (language: string) => void;
};
export function WelcomePage({
  onStart,
  onLanguageChange
}: WelcomePageProps) {
  return <div className="flex flex-col items-center justify-center flex-1 text-center">
      <div className="mb-8">
        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Friendly AI Therapist Avatar" className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg mx-auto" />
        <h1 className="text-3xl font-bold mt-6 text-teal-700">
          Welcome to Sakoon AI
        </h1>
        <p className="mt-3 text-slate-600 max-w-md mx-auto">
          Your personal AI therapist, available 24/7 in multiple languages
        </p>
      </div>
      <div className="mb-8 w-full max-w-md">
        <LanguageSelector onLanguageChange={onLanguageChange} />
      </div>
      <div className="flex flex-col gap-4 w-full max-w-md">
        <button onClick={onStart} className="bg-teal-600 hover:bg-teal-700 text-white py-4 px-6 rounded-lg flex items-center justify-center gap-2 shadow-md transition-colors">
          <div size={24} />
          <span>Start Talking</span>
        </button>
        <button className="bg-white hover:bg-gray-50 text-teal-700 py-4 px-6 rounded-lg flex items-center justify-center gap-2 shadow-sm border border-gray-200 transition-colors">
          <div size={24} />
          <span>Listen to Introduction</span>
        </button>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <FeatureCard icon="🗣️" title="Multilingual" description="Support in 7 Pakistani languages" />
        <FeatureCard icon="🔒" title="Private" description="Secure and confidential conversations" />
        <FeatureCard icon="⏱️" title="24/7 Available" description="Get help anytime you need" />
      </div>
    </div>;
}
type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
};
function FeatureCard({
  icon,
  title,
  description
}: FeatureCardProps) {
  return <div className="bg-white rounded-lg p-4 shadow-sm w-36 text-center">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-medium text-teal-700">{title}</h3>
      <p className="text-xs text-slate-500">{description}</p>
    </div>;
}