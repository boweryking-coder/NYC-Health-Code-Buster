import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900 text-white shadow-lg border-b border-slate-700">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 10l.01.01" />
        </svg>
        <h1 className="text-xl md:text-2xl font-bold tracking-wider">
          NYC Health Code Violation Analyzer
        </h1>
      </div>
    </header>
  );
};