import React from 'react';

const Tokenomics = () => {
  const cards = [
    { title: 'TOTAL SUPPLY', value: '1,000,000,000', color: 'var(--primary)' },
    { title: 'TAXES', value: '0/0', color: 'var(--accent)' },
    { title: 'LIQUIDITY', value: 'BURNED', color: 'var(--accent2)' },
    { title: 'MECHANISM', value: 'FAIR LAUNCH', color: 'var(--secondary)' }
  ];

  return (
    <section id="tokenomics" style={{ padding: '100px 0' }}>
      <div className="container">
        <h2 style={{ fontSize: '4rem', marginBottom: '60px', textAlign: 'center' }}>TOKENOMICS</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px'
        }}>
          {cards.map((card, i) => (
            <div key={i} className="card-nb" style={{ 
              backgroundColor: card.color, 
              color: i === 3 ? 'white' : 'var(--border)',
              textAlign: 'center' 
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{card.title}</h3>
              <p style={{ fontSize: '2rem', fontFamily: 'var(--font-head)' }}>{card.value}</p>
            </div>
          ))}
        </div>
        
        <div className="card-nb" style={{ marginTop: '50px', background: '#fff' }}>
          <p style={{ fontSize: '1.2rem', textAlign: 'center' }}>
            Aarany is committed to a transparent and safe ecosystem. 100% of tokens are distributed fairly through the Pump.fun bonding curve. 
            No dev wallets, no hidden allocations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
