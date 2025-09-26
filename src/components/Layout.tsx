import React from 'react';
type LayoutProps = {
  children: ReactNode;
};
export function Layout({
  children
}: LayoutProps) {
  return <div className="min-h-screen bg-gradient-to-b from-blue-50 to-teal-50 text-slate-800">
      <div className="max-w-5xl mx-auto px-4 py-6 min-h-screen flex flex-col">
        <header className="mb-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-teal-700">Sakoon AI</h1>
            <div className="text-sm text-teal-600">
              24/7 Mental Health Support
            </div>
          </div>
        </header>
        <main className="flex-1 flex flex-col">{children}</main>
        <footer className="mt-auto pt-6 pb-2 text-center text-sm text-slate-500">
          <p>Sakoon AI: Your Multilingual Mental Health Companion</p>
        </footer>
      </div>
    </div>;
}