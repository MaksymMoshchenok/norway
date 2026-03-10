import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-500 py-16 text-center border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <div className="w-16 h-16 bg-gradient-to-tr from-stone-800 to-stone-700 rounded-[1.5rem] shadow-inner flex items-center justify-center text-2xl font-extrabold text-stone-300 mb-8 border border-stone-700/50">SF</div>
        <div className="flex gap-8 mb-10 font-bold uppercase tracking-wider text-sm">
            <a href="#" className="hover:text-amber-500 transition-colors">Про нас</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Договір оферти</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Конфіденційність</a>
        </div>
        <p className="font-medium">&copy; {new Date().getFullYear()} School Friends. Усі права захищено.</p>
        <p className="mt-3 text-stone-600 max-w-sm mx-auto font-medium">Норвезька мова для українців. Створено з турботою у фіордах.</p>
      </div>
    </footer>
  );
}
