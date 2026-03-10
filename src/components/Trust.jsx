import React from 'react';
import { motion } from 'framer-motion';

export default function Trust() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section className="bg-[#FDFBF7] py-20 px-4 sm:px-6 lg:px-8 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative"
        >
          {/* Decorative connection line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-200 to-transparent -translate-y-1/2 z-0"></div>

          <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 space-y-4 bubble-shadow border border-white relative z-10 transform transition-transform hover:-translate-y-2 duration-300">
            <h3 className="text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-orange-500 pb-2">85%</h3>
            <p className="text-stone-600 text-lg font-medium leading-relaxed">
              дістають роботу за фахом у Норвегії в перші 4 місяці.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 space-y-4 bubble-shadow border border-white relative z-10 transform transition-transform hover:-translate-y-2 duration-300">
            <h3 className="text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-orange-500 pb-2">1200+</h3>
            <p className="text-stone-600 text-lg font-medium leading-relaxed">
             відпрацьованих сценаріїв: NAV, податки, оренда та лікарі.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 space-y-4 bubble-shadow border border-white relative z-10 transform transition-transform hover:-translate-y-2 duration-300">
            <h3 className="text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-orange-500 pb-2">8 тижнів</h3>
            <p className="text-stone-600 text-lg font-medium leading-relaxed">
              середній термін подолання бар’єра завдяки повному зануренню.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
