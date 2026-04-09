import React from 'react';

const Navbar = () => {
  return (
    <nav style={{
      position: 'sticky',
      top: '0',
      width: '100%',
      backgroundColor: 'var(--bg-page)',
      borderBottom: '4px solid var(--border)',
      zIndex: 100,
      padding: '15px 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div className="font-head" style={{ fontSize: '2rem' }}>AARANY</div>
        <div style={{
          display: 'flex',
          gap: '30px',
          fontFamily: 'var(--font-head)',
          fontSize: '1.1rem'
        }}>
          <a href="#hero" className="nav-link">HOME</a>
          <a href="#lore" className="nav-link">LORE</a>
          <a href="#how-to-buy" className="nav-link">BUY</a>
          <a href="#tokenomics" className="nav-link">TOKENOMICS</a>
          <a href="#pfp" className="nav-link">AI PFP</a>
        </div>
        <a href="https://dexscreener.com/solana/5ix9xmw9getvel9a66nzdfparfefvjmv6caxe2twbfzp" target="_blank" className="btn-nb" style={{ padding: '8px 16px', fontSize: '1rem' }}>
          BUY NOW
        </a>
      </div>
      <style>{`
        .nav-link:hover { color: var(--accent); transition: color 0.2s; }
        @media (max-width: 768px) {
          .nav-link { display: none; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
