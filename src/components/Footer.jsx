import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      padding: '60px 0',
      borderTop: '4px solid var(--border)',
      textAlign: 'center',
      backgroundColor: 'var(--primary)'
    }}>
      <div className="container">
        <h2 className="font-head" style={{ fontSize: '3rem', marginBottom: '20px' }}>AARANY</h2>
        <p style={{ marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
          A symbol of compassion and protection on the Solana blockchain. Join our pride and nurture the future.
        </p>
        <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
          © 2026 Aarany - The Protective Lioness. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
