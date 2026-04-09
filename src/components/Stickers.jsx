import React from 'react';

const Stickers = () => {
  const stickers = [
    { emoji: '🦁', top: '10%', left: '5%', rotate: '-15deg' },
    { emoji: '👑', top: '20%', right: '10%', rotate: '10deg' },
    { emoji: '🔥', top: '60%', left: '2%', rotate: '5deg' },
    { emoji: '✨', bottom: '15%', right: '5%', rotate: '-20deg' },
    { emoji: '🚀', top: '40%', right: '2%', rotate: '15deg' },
  ];

  return (
    <div className="sticker-float" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }}>
      {stickers.map((s, i) => (
        <div key={i} className="animate-float" style={{
          position: 'absolute',
          top: s.top,
          left: s.left,
          right: s.right,
          bottom: s.bottom,
          fontSize: '3rem',
          transform: `rotate(${s.rotate})`,
          opacity: 0.6
        }}>
          {s.emoji}
        </div>
      ))}
    </div>
  );
};

export default Stickers;
