import React from 'react';

const Ticker = ({ speed = 20, reverse = false, text = "$AARANY " }) => {
  return (
    <div style={{
      overflow: 'hidden',
      padding: '15px 0',
      background: reverse ? 'var(--accent2)' : 'var(--accent)',
      borderTop: '4px solid var(--border)',
      borderBottom: '4px solid var(--border)',
      whiteSpace: 'nowrap',
      zIndex: '10'
    }}>
      <div style={{
        display: 'inline-block',
        animation: `${reverse ? 'ticker-rev' : 'ticker'} ${speed}s linear infinite`,
        fontFamily: 'var(--font-head)',
        fontSize: '2rem',
        color: 'white'
      }}>
        {Array(20).fill(text).join(' • ')}
        {Array(20).fill(text).join(' • ')}
      </div>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes ticker-rev {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default Ticker;
