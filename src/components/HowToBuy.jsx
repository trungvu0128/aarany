import React from 'react';
import { FaWallet, FaCoins, FaSearchDollar, FaExchangeAlt } from 'react-icons/fa';

const HowToBuy = () => {
  const steps = [
    {
      icon: <FaWallet />,
      title: "CREATE WALLET",
      desc: "Download Phantom or Solflare from the app store or as a browser extension.",
      color: "var(--primary)"
    },
    {
      icon: <FaCoins />,
      title: "GET SOME SOL",
      desc: "Have SOL in your wallet to switch to $AARANY. Buy it on an exchange or bridge it.",
      color: "var(--accent)"
    },
    {
      icon: <FaSearchDollar />,
      title: "THROUGH PUMP.FUN",
      desc: "Paste our contract address into Pump.fun or Dexscreener to find the token.",
      color: "var(--accent2)"
    },
    {
      icon: <FaExchangeAlt />,
      title: "SWAP FOR $AARANY",
      desc: "Switch SOL for $AARANY. We have 0% taxes, so you don't need to worry about slippage!",
      color: "var(--secondary)"
    }
  ];

  return (
    <section id="how-to-buy" style={{ padding: '100px 0', backgroundColor: 'var(--bg-page)' }}>
      <div className="container">
        <h2 style={{ fontSize: '4rem', marginBottom: '60px', textAlign: 'center' }}>HOW TO BUY</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px'
        }}>
          {steps.map((step, i) => (
            <div key={i} className="card-nb" style={{ 
              backgroundColor: step.color,
              color: i === 3 ? 'white' : 'var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}>
              <div style={{ fontSize: '3rem' }}>{step.icon}</div>
              <h3 style={{ fontSize: '1.5rem' }}>{step.title}</h3>
              <p style={{ lineHeight: '1.4' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToBuy;
