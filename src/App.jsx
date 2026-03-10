import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import Teachers from './components/Teachers';
import Reviews from './components/Reviews';
import CTAForm from './components/CTAForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased bg-stone-50 text-stone-900 w-full min-h-screen">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <Teachers />
        <Reviews />
        <CTAForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
