import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative bg-[#FDFBF7] text-stone-900 pt-32 pb-24 lg:pt-40 lg:pb-32 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[95vh] overflow-hidden">
      {/* 3D / Bubble Background Elements */}
      <div className="absolute top-10 right-10 md:-translate-y-12 md:translate-x-1/3 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-gradient-to-br from-amber-300 to-orange-400 rounded-full blur-[80px] md:blur-[120px] opacity-40 pointer-events-none mix-blend-multiply"></div>
      <div className="absolute bottom-10 left-10 md:translate-y-1/3 md:-translate-x-1/3 w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-gradient-to-tr from-yellow-300 to-amber-200 rounded-full blur-[70px] md:blur-[100px] opacity-50 pointer-events-none mix-blend-multiply"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 mt-10">
        
        {/* Left Text Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 text-center lg:text-left"
        >
          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-[4.5rem] text-stone-900 leading-[1.15]">
            Перестаньте мовчати в Норвегії: <br className="hidden lg:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500 block mt-2 pb-2">впевнена розмовна мова за 60 днів</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg md:text-xl lg:text-2xl text-stone-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
            70% кожного уроку — ваша практика. Опануйте діалекти та живу мову для роботи й життя серед фіордів без страху зробити помилку.
          </motion.p>
          <motion.div variants={itemVariants} className="pt-6">
            <button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-bold text-lg md:text-xl py-5 md:py-6 px-10 md:px-14 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(249,115,22,0.4)] hover:shadow-[0_25px_60px_-10px_rgba(249,115,22,0.5)] transition-all duration-300 transform hover:-translate-y-2 inline-flex items-center justify-center">
              Отримати план навчання
            </button>
          </motion.div>
        </motion.div>

        {/* Right Image Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-400 to-orange-400 rounded-[3rem] blur-2xl opacity-30 transform translate-x-4 translate-y-6"></div>
          <div className="relative rounded-[3rem] overflow-hidden border-8 border-white/60 bubble-shadow backdrop-blur-sm z-10 w-full aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2670&auto=format&fit=crop" 
              alt="Студенти, що спілкуються" 
              className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute -bottom-10 -left-10 bg-white p-6 rounded-[2rem] bubble-shadow z-20 flex items-center gap-4"
          >
            <div className="text-4xl">🇳🇴</div>
            <div>
              <p className="font-bold text-stone-900 leading-none mb-1">+1200 учнів</p>
              <p className="text-sm font-medium text-stone-500">вже знайшли роботу</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
