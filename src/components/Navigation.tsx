import React from 'react';
import { MessageSquareIcon, BarChart3Icon, BookOpenIcon, SettingsIcon } from 'lucide-react';
type NavigationProps = {
  onNavigate: (page: string) => void;
};
export function Navigation({
  onNavigate
}: NavigationProps) {
  return <nav className="bg-white rounded-xl p-2 shadow-md">
      <ul className="flex justify-around">
        <NavItem icon={<MessageSquareIcon size={20} />} label="Therapist" onClick={() => onNavigate('therapist')} />
        <NavItem icon={<BarChart3Icon size={20} />} label="Mood" onClick={() => onNavigate('mood')} />
        <NavItem icon={<BookOpenIcon size={20} />} label="Learn" onClick={() => onNavigate('education')} />
        <NavItem icon={<SettingsIcon size={20} />} label="Settings" onClick={() => onNavigate('settings')} />
      </ul>
    </nav>;
}
type NavItemProps = {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
};
function NavItem({
  icon,
  label,
  onClick
}: NavItemProps) {
  return <li>
      <button onClick={onClick} className="flex flex-col items-center p-2 rounded-lg hover:bg-teal-50 transition-colors">
        <span className="text-teal-700">{icon}</span>
        <span className="text-xs mt-1 text-slate-600">{label}</span>
      </button>
    </li>;
}