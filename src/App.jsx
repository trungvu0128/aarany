import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Lore from './components/Lore';
import Tokenomics from './components/Tokenomics';
import HowToBuy from './components/HowToBuy';
import PfpGenerator from './components/PfpGenerator';
import Cursor from './components/Cursor';
import Stickers from './components/Stickers';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Cursor />
      <Stickers />
      <Navbar />
      <Hero />
      <Ticker speed={30} />
      <Lore />
      <Ticker speed={40} reverse={true} text="NURTURE • PROTECT • GROW " />
      <HowToBuy />
      <Tokenomics />

      <PfpGenerator />
      <Footer />
    </div>
  );
}

export default App;
