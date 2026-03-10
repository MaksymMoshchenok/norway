import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Map } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "Побут та бюрократія",
      badge: "ОСНОВА",
      icon: <Building2 className="w-10 h-10" />,
      desc: "Навчитеся заповнювати Skattemelding, спілкуватися з лікарем та розуміти договір оренди."
    },
    {
      title: "Кар’єрний прорив",
      badge: "ПРО",
      icon: <Briefcase className="w-10 h-10" />,
      desc: "Підготуємо до співбесіди, навчимо впевнено вести мітинги та вільно спілкуватися з колегами під час Lunsj."
    },
    {
      title: "Діалекти та культура",
      badge: "ІНТЕГРАЦІЯ",
      icon: <Map className="w-10 h-10" />,
      desc: "Будемо розуміти реальну вимову різних регіонів та пояснимо «культурний код» норвежців, щоб стати своїми."
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="bg-white py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-40 right-0 translate-x-1/2 w-[400px] h-[400px] bg-amber-100 rounded-full blur-[80px] opacity-60"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-stone-900 mb-6 leading-tight">Відчуйте свободу через <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">спілкування</span></h2>
          <p className="text-lg md:text-xl text-stone-500 font-medium">Ми не вчимо за застарілими підручниками. Готуємо до реальних життєвих ситуацій.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <motion.div 
              key={idx} 
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2 }}
              className="bg-[#FDFBF7] rounded-[3rem] p-10 md:p-12 hover:-translate-y-4 transition-transform duration-500 border border-amber-50 bubble-shadow-hover relative group"
            >
              <div className="absolute top-8 right-8 bg-amber-100/50 text-orange-600 text-xs font-bold px-4 py-2 rounded-full tracking-widest backdrop-blur-sm">
                {service.badge}
              </div>
              <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-400 text-white rounded-[1.5rem] flex items-center justify-center mb-8 shadow-lg shadow-orange-500/30 transform group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-3xl text-stone-900 mb-5 leading-tight">{service.title}</h3>
              <p className="text-stone-500 font-medium leading-relaxed text-lg">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
