import React from 'react';
import { ArrowLeftIcon, BookOpenIcon } from 'lucide-react';
type PsychoEducationProps = {
  onBack: () => void;
  language: string;
};
export function PsychoEducation({
  onBack,
  language
}: PsychoEducationProps) {
  const modules = [{
    title: 'Understanding Anxiety',
    description: 'Learn about anxiety symptoms and coping strategies',
    progress: 30,
    image: 'https://images.unsplash.com/photo-1474418397713-003ec9d51b04?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
  }, {
    title: 'Stress Management',
    description: 'Techniques to manage everyday stress',
    progress: 0,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
  }, {
    title: 'Healthy Sleep Habits',
    description: 'Improve your sleep quality with these practices',
    progress: 0,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
  }, {
    title: 'Building Resilience',
    description: 'Develop skills to bounce back from challenges',
    progress: 0,
    image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
  }];
  return <div className="flex flex-col h-full">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="mr-4 bg-white rounded-full p-2 shadow-sm">
          <ArrowLeftIcon size={16} />
        </button>
        <h2 className="text-xl font-medium text-teal-700 flex items-center gap-2">
          <BookOpenIcon size={20} />
          Learn About Mental Health
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((module, index) => <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="h-32 overflow-hidden">
              <img src={module.image} alt={module.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-medium text-lg text-slate-800">
                {module.title}
              </h3>
              <p className="text-sm text-slate-600 mb-3">
                {module.description}
              </p>
              <div className="flex items-center mb-2">
                <div className="flex-1 bg-slate-200 rounded-full h-2 mr-2">
                  <div className="bg-teal-500 h-2 rounded-full" style={{
                width: `${module.progress}%`
              }}></div>
                </div>
                <span className="text-xs text-slate-500">
                  {module.progress}%
                </span>
              </div>
              <button className="bg-teal-600 hover:bg-teal-700 text-white text-sm py-2 px-4 rounded-lg transition-colors w-full">
                {module.progress > 0 ? 'Continue' : 'Start'}
              </button>
            </div>
          </div>)}
      </div>
    </div>;
}