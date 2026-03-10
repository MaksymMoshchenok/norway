import React from 'react';
import { motion } from 'framer-motion';

export default function Teachers() {
  const teachers = [
    {
      name: "Анна",
      role: "Медицина та загальна практика",
      desc: "Осло. Допомогла 150+ українським медикам підтвердити дипломи та отримати ліцензію.",
      imgUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Марк",
      role: "Експерт із діалектів",
      desc: "Його учні перестають боятися специфічної вимови Бергена чи Ставангера вже після 1-го місяця.",
      imgUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Олена",
      role: "Бізнес-ментор",
      desc: "Підготувала 40+ спеціалістів до інтерв’ю в нафтових та IT-гігантах Норвегії.",
      imgUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section className="bg-amber-50 py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24 max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-8">Наші френд-тічери</h2>
          <p className="text-lg md:text-xl text-stone-600 font-medium leading-relaxed">
            Наші ментори самі пройшли шлях адаптації в Норвегії. Вони навчать вас не лише граматиці, а й культурним кодам.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teachers.map((t, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white rounded-[3rem] p-10 md:p-12 bubble-shadow border border-white group overflow-hidden relative"
            >
              <div className="relative w-40 h-40 mx-auto mb-10">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-400 to-orange-400 rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 scale-110"></div>
                <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden border-4 border-white shadow-lg transform group-hover:-translate-y-2 group-hover:rotate-3 transition-all duration-500">
                  <img src={t.imgUrl} alt={t.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <h3 className="text-3xl text-center text-stone-900 mb-3">{t.name}</h3>
              <p className="text-center text-orange-500 font-bold mb-6 text-xs uppercase tracking-widest">{t.role}</p>
              <p className="text-stone-500 text-center font-medium leading-relaxed text-lg">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
