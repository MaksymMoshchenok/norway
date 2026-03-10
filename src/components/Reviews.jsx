import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Ігор Карпенко",
      text: "Спершу боявся навіть замовити каву. Після місяця в School Friends сам домовився про знижку на оренду квартири норвезькою.",
      imgUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Марина Олексієнко",
      text: "Думала, що в 40 років мову не вивчити. Але тут немає нудних правил — тільки те, що реально питають у NAV.",
      imgUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Олександр Коваленко",
      text: "Найбільше зацінив розмовні клуби. Вчителі знають всі нюанси — від сленгу до того, як поводитися на Julebord. 5 зірок.",
      imgUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
    }
  ];

  return (
    <section className="bg-[#FDFBF7] py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden text-stone-900 border-t border-amber-100">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">Ваші <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">історії успіху</span></h2>
          <p className="text-lg md:text-xl font-medium text-stone-500">
            Олена прийшла до нас з нулем, а через 4 місяці отримала роботу. Подивіться історії тих, хто знаходить своє місце.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((r, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white rounded-[3rem] p-10 md:p-12 bubble-shadow flex flex-col justify-between transform transition-all hover:-translate-y-4 duration-500 border border-amber-50 relative group"
            >
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-amber-100 rounded-full blur-2xl opacity-50 group-hover:bg-orange-100 transition-colors duration-500 pointer-events-none"></div>
              
              <div className="mb-8 relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <Quote className="w-12 h-12 text-amber-300 opacity-80" />
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-stone-600 font-medium leading-relaxed text-lg lg:text-xl">{r.text}</p>
              </div>
              
              <div className="flex items-center space-x-6 border-t border-stone-100 pt-8 mt-auto relative z-10">
                <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden shadow-md border-2 border-amber-100">
                  <img src={r.imgUrl} alt={r.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-stone-900 text-lg">{r.name}</p>
                  <p className="text-sm text-stone-500 font-medium mt-1">Випускник курсу</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
