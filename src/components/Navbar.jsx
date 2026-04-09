import React, { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#hero', label: 'HOME' },
    { href: '#lore', label: 'LORE' },
    { href: '#how-to-buy', label: 'BUY' },
    { href: '#tokenomics', label: 'TOKENOMICS' },
    { href: '#pfp', label: 'AI PFP' },
  ];

  return (
    <nav style={{
      position: 'sticky',
      top: '0',
      width: '100%',
      backgroundColor: 'var(--bg-page)',
      borderBottom: '4px solid var(--border)',
      zIndex: 1000,
      padding: '15px 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="font-head" style={{ fontSize: '2rem' }}>AARANY</div>

        {/* Desktop Links */}
        <div className="nav-links" style={{ display: 'flex', gap: '30px', fontFamily: 'var(--font-head)', fontSize: '1.1rem' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a href="https://dexscreener.com/solana/5ix9xmw9getvel9a66nzdfparfefvjmv6caxe2twbfzp" target="_blank" className="btn-nb nav-cta" style={{ padding: '8px 16px', fontSize: '1rem' }}>
          BUY NOW
        </a>

        {/* Mobile Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(o => !o)}
          style={{ display: 'none', background: 'none', border: '3px solid var(--border)', padding: '6px 10px', cursor: 'pointer', fontFamily: 'var(--font-head)', fontSize: '1.2rem' }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          backgroundColor: 'var(--bg-page)',
          borderTop: '3px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          padding: '10px 20px',
          gap: '10px',
          fontFamily: 'var(--font-head)',
          fontSize: '1.2rem'
        }}>
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ padding: '10px 0', borderBottom: '2px solid var(--border)' }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://dexscreener.com/solana/5ix9xmw9getvel9a66nzdfparfefvjmv6caxe2twbfzp"
            target="_blank"
            className="btn-nb"
            style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
          >
            BUY NOW
          </a>
        </div>
      )}

      <style>{`
        .nav-link:hover { color: var(--accent); transition: color 0.2s; }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-cta { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
