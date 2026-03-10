import React from 'react';

export default function CTAForm() {
  return (
    <section className="bg-stone-900 py-32 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden rounded-t-[4rem] md:rounded-t-[6rem] -mt-10 z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
      {/* 3D Bubble Decorations */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-gradient-to-bl from-amber-500 to-orange-600 rounded-full blur-[100px] opacity-30 pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[300px] h-[300px] bg-gradient-to-tr from-orange-400 to-amber-300 rounded-full blur-[80px] opacity-20 pointer-events-none mix-blend-screen"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">Почніть говорити вже <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">цього тижня</span></h2>
          <p className="text-lg md:text-xl text-stone-400 font-medium leading-relaxed">
            Залиште заявку, щоб отримати аудит ваших знань та персональну карту навчання на найближчі 6 місяців.
          </p>
        </div>
        
        <form className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-8 md:p-14 border border-white/10 shadow-2xl relative max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="space-y-3">
              <label htmlFor="name" className="block text-sm font-bold text-stone-300 ml-4 uppercase tracking-wider">Ваше ім'я</label>
              <input type="text" id="name" className="w-full bg-stone-800/80 border border-stone-700 rounded-full px-8 py-5 text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all placeholder-stone-500 text-lg shadow-inner" placeholder="Введіть ім'я" />
            </div>
            <div className="space-y-3">
              <label htmlFor="phone" className="block text-sm font-bold text-stone-300 ml-4 uppercase tracking-wider">Номер телефону</label>
              <input type="tel" id="phone" className="w-full bg-stone-800/80 border border-stone-700 rounded-full px-8 py-5 text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all placeholder-stone-500 text-lg shadow-inner" placeholder="+47 --- -- ---" />
            </div>
          </div>
          <button type="button" className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-bold text-xl py-6 rounded-full shadow-[0_15px_40px_-10px_rgba(249,115,22,0.5)] hover:shadow-[0_20px_50px_-10px_rgba(249,115,22,0.6)] transition-all duration-300 transform hover:-translate-y-1">
            Записатися на безкоштовний аудит
          </button>
          
          <div className="mt-12 pt-10 border-t border-white/10 text-center">
            <p className="text-stone-400 font-medium leading-relaxed text-base">
              <span className="text-amber-400">Гарантія результату:</span> Або ми довчимо вас безкоштовно. <br className="hidden sm:block"/>
              Повертаємо кошти за невикористані уроки без зайвих питань.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
