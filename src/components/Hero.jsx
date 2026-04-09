import React, { useState } from 'react';
import { FaCopy, FaTwitter, FaInstagram } from 'react-icons/fa';

const CA = 'FdjtuyBntH8FoGHsjLuBWqehTTVcSEWsDiB82xD5pump';
const MASCOT_URL = '/mascot.png';

const Hero = () => {
  const [boops, setBoops] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" style={{ padding: '80px 0', position: 'relative' }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', lineHeight: '0.9', marginBottom: '20px', display: 'block' }}>
            <div className="chaotic-text">
              {"AARANY".split("").map((c, i) => <span key={i}>{c}</span>)}
            </div>
            <div className="chaotic-text">
              {"PROTECTS".split("").map((c, i) => <span key={i} style={{ color: 'var(--accent)' }}>{c}</span>)}
              <span style={{ display: 'inline-block' }}>&nbsp;</span>
              <span style={{ whiteSpace: 'nowrap', display: 'inline-block' }}>
                {"US ALL".split("").map((c, i) => (
                  <span key={i}>{c === " " ? "\u00A0" : c}</span>
                ))}
              </span>
            </div>
          </h1>
          <p style={{ fontSize: '1.5rem', marginBottom: '40px', fontWeight: '500' }}>
            The Protective Lioness - A guardian deity in the world of Solana. The strength of a lioness combined with motherly devotion.
          </p>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            marginBottom: '40px'
          }}>
            <div className="card-nb" style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '15px 20px',
              backgroundColor: '#fff',
              fontSize: '0.9rem',
              wordBreak: 'break-all'
            }}>
              <code>{CA}</code>
              <button 
                onClick={handleCopy} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', marginLeft: '10px' }}
              >
                <FaCopy style={{ color: copied ? 'var(--accent)' : 'inherit' }} />
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href="https://x.com/i/communities/2037197899218436489" target="_blank" className="btn-nb">
                <FaTwitter /> TWITTER
              </a>
              <a href="https://www.instagram.com/reels/DW1epIKjl4a/" target="_blank" className="btn-nb" style={{ background: 'var(--secondary)', color: 'white' }}>
                <FaInstagram /> INSTAGRAM
              </a>
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div 
            onClick={() => setBoops(b => b + 1)}
            style={{
              cursor: 'pointer',
              transition: 'transform 0.1s',
              transform: `rotate(${boops % 2 === 0 ? '-5deg' : '5deg'}) scale(${1 + (boops % 10) * 0.02})`
            }}
          >
            <img 
              src={MASCOT_URL} 
              alt="Aarany" 
              className="animate-float"
              style={{
                width: '100%',
                maxWidth: '500px',
                border: '10px solid var(--border)',
                boxShadow: '20px 20px 0px var(--border)'
              }}
            />
          </div>
          <div className="font-head" style={{
            position: 'absolute',
            top: '-20px',
            right: '0',
            background: 'var(--accent)',
            padding: '10px 20px',
            border: '4px solid var(--border)',
            transform: 'rotate(15deg)',
            fontSize: '1.5rem'
          }}>
            BOOPS: {boops}
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 992px) {
          #hero .container { grid-template-columns: 1fr; text-align: center; }
          h1 { fontSize: 3.5rem !important; }
          .card-nb { justify-content: center; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
