import React, { useState, useEffect } from 'react';

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState([]);

  useEffect(() => {
    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onClick = () => {
      const newTrail = {
        id: Date.now(),
        x: position.x,
        y: position.y,
        emoji: ['🦁', '👑', '🔥', '✨'][Math.floor(Math.random() * 4)]
      };
      setTrails(prev => [...prev.slice(-10), newTrail]);
      setTimeout(() => {
        setTrails(prev => prev.filter(t => t.id !== newTrail.id));
      }, 1000);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
    };
  }, [position.x, position.y]);

  return (
    <>
      <div 
        className="custom-cursor"
        style={{
          position: 'fixed',
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)',
          width: '30px',
          height: '30px',
          backgroundColor: 'var(--primary)',
          border: '3px solid var(--border)',
          borderRadius: '50%',
          zIndex: 9999,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px'
        }}
      >
        🦁
      </div>
      {trails.map(trail => (
        <div
          key={trail.id}
          style={{
            position: 'fixed',
            left: trail.x,
            top: trail.y,
            transform: 'translate(-50%, -50%)',
            zIndex: 9998,
            pointerEvents: 'none',
            fontSize: '24px',
            animation: 'float 1s ease-out forwards'
          }}
        >
          {trail.emoji}
        </div>
      ))}
    </>
  );
};

export default Cursor;
