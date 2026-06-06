import React from 'react';

export default function Header() {
  return (
    <header className="bg-slate-800 text-white py-4 px-6 shadow-md mb-8">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">ChessPortal</h1>
        <span className="text-sm bg-slate-700 px-3 py-1 rounded-full text-slate-300">სასწავლო პლატფორმა</span>
      </div>
    </header>
  );
}