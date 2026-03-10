import React from 'react';

export default function Header() {
  return (
    <header className="absolute top-0 w-full z-50 px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/60 backdrop-blur-md rounded-full px-6 py-3 shadow-sm border border-white/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center font-serif text-xl font-bold text-stone-900 leading-none shadow-sm">SF</div>
          <div className="text-xl md:text-2xl font-serif font-bold text-stone-900 tracking-tight">School Friends</div>
        </div>
        <button className="text-white bg-stone-900 font-sans font-medium hover:bg-stone-800 transition-colors px-6 py-2.5 rounded-full shadow-sm hidden sm:block">
          Увійти в кабінет
        </button>
        <button className="text-stone-900 font-sans font-medium px-4 py-2 sm:hidden flex flex-col gap-1.5">
           <span className="w-6 h-0.5 bg-stone-900 rounded-full"></span>
           <span className="w-6 h-0.5 bg-stone-900 rounded-full"></span>
           <span className="w-4 h-0.5 bg-stone-900 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
