import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingWidget from './components/BookingWidget';
import Features from './components/Features';
import Groups from './components/Groups';
import Amenities from './components/Amenities';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <BookingWidget />
      <Features />
      <Groups />
      <Amenities />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
