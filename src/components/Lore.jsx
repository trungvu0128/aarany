import React from 'react';

const Lore = () => {
  return (
    <section id="lore" style={{ padding: '100px 0', backgroundColor: 'var(--secondary)', color: 'white' }}>
      <div className="container">
        <h2 className="chaotic-text" style={{ fontSize: 'clamp(2rem, 8vw, 4rem)', marginBottom: '40px', textAlign: 'center', width: '100%', lineHeight: '1.1' }}>
          <div>
            {"THE LEGEND OF".split("").map((char, i) => (
              <span key={i}>{char === " " ? "\u00A0" : char}</span>
            ))}
          </div>
          <div>
            {"AARANY".split("").map((char, i) => (
              <span key={i}>{char === " " ? "\u00A0" : char}</span>
            ))}
          </div>
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '40px',
          alignItems: 'start'
        }}>
          {/* Column 1: Enhanced Banner */}
          <div style={{ position: 'sticky', top: '120px' }}>
            <img 
              src="/banner.png" 
              alt="Aarany Banner" 
              style={{
                width: '100%',
                borderRadius: '0',
                border: '6px solid var(--border)',
                boxShadow: '12px 12px 0px var(--border)',
                height: 'auto',
                aspectRatio: '4/5',
                objectFit: 'cover'
              }}
            />
          </div>

          {/* Column 2: Story & Features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div className="card-nb" style={{ color: 'var(--border)', transform: 'rotate(-1deg)' }}>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                In the dense jungles of Solana, where other tokens hunt for fleeting prey, 
                <strong> Aarany</strong> emerges as a symbol of protection. She is not just a fierce hunter; 
                she is the mother of the community, shielding every holder under her golden wings.
              </p>
            </div>
            
            <div className="card-nb" style={{ color: 'var(--border)', transform: 'rotate(1deg)', backgroundColor: 'var(--primary)' }}>
              <h3 style={{ fontSize: '2rem' }}>Fierce</h3>
              <p>Fighting against FUD and manipulation with unwavering strength.</p>
            </div>
            
            <div className="card-nb" style={{ color: 'var(--border)', transform: 'rotate(-0.5deg)', backgroundColor: 'var(--accent)' }}>
              <h3 style={{ fontSize: '2rem' }}>Devoted</h3>
              <p>Always prioritizing the safety and growth of the pride (community).</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #lore .container > div { grid-template-columns: 1fr; }
          .chaotic-text { font-size: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
};

export default Lore;
