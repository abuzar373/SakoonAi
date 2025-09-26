import React from 'react';
import { ArrowLeftIcon, BarChart3Icon } from 'lucide-react';
type MoodTrackerProps = {
  onBack: () => void;
  language: string;
};
export function MoodTracker({
  onBack,
  language
}: MoodTrackerProps) {
  const moods = [{
    emoji: '😊',
    label: 'Happy',
    color: 'bg-green-100 border-green-200'
  }, {
    emoji: '😐',
    label: 'Neutral',
    color: 'bg-blue-100 border-blue-200'
  }, {
    emoji: '😔',
    label: 'Sad',
    color: 'bg-indigo-100 border-indigo-200'
  }, {
    emoji: '😡',
    label: 'Angry',
    color: 'bg-red-100 border-red-200'
  }, {
    emoji: '😰',
    label: 'Anxious',
    color: 'bg-yellow-100 border-yellow-200'
  }, {
    emoji: '😴',
    label: 'Tired',
    color: 'bg-purple-100 border-purple-200'
  }];
  return <div className="flex flex-col h-full">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="mr-4 bg-white rounded-full p-2 shadow-sm">
          <ArrowLeftIcon size={16} />
        </button>
        <h2 className="text-xl font-medium text-teal-700 flex items-center gap-2">
          <BarChart3Icon size={20} />
          Mood Tracker
        </h2>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h3 className="text-lg font-medium mb-4 text-slate-700">
          How are you feeling today?
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {moods.map(mood => <button key={mood.label} className={`flex flex-col items-center p-4 rounded-lg border ${mood.color} transition-transform hover:scale-105`}>
              <span className="text-3xl mb-2">{mood.emoji}</span>
              <span className="text-sm text-slate-700">{mood.label}</span>
            </button>)}
        </div>
        <div className="mt-6">
          <button className="bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg w-full transition-colors">
            Record Mood
          </button>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-medium mb-4 text-slate-700">
          Your Mood History
        </h3>
        <div className="flex justify-center items-center h-40 bg-slate-50 rounded-lg border border-slate-200">
          <p className="text-slate-400 text-sm">
            Your mood history will appear here
          </p>
        </div>
      </div>
    </div>;
}