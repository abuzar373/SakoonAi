import React from 'react';
import { GlobeIcon } from 'lucide-react';
type LanguageSelectorProps = {
  onLanguageChange: (language: string) => void;
};
export function LanguageSelector({
  onLanguageChange
}: LanguageSelectorProps) {
  const languages = [{
    id: 'english',
    name: 'English'
  }, {
    id: 'urdu',
    name: 'اردو'
  }, {
    id: 'punjabi',
    name: 'پنجابی'
  }, {
    id: 'sindhi',
    name: 'سنڌي'
  }, {
    id: 'pashto',
    name: 'پښتو'
  }, {
    id: 'balochi',
    name: 'بلوچی'
  }, {
    id: 'saraiki',
    name: 'سرائیکی'
  }];
  return <div className="w-full">
      <label className="flex items-center gap-2 text-slate-600 mb-2 text-sm">
        <GlobeIcon size={16} />
        <span>Select your preferred language:</span>
      </label>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {languages.map(lang => <button key={lang.id} onClick={() => onLanguageChange(lang.id)} className="bg-white hover:bg-teal-50 border border-gray-200 rounded-md py-2 px-3 text-sm transition-colors">
            {lang.name}
          </button>)}
      </div>
    </div>;
}