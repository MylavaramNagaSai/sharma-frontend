import { useEffect, useState } from 'react';

export default function MagicCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrameId;

    const updatePosition = (e) => {
      // requestAnimationFrame ensures the cursor updates exactly when the monitor refreshes
      animationFrameId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', updatePosition);
    
    return () => {
      window.removeEventListener('mousemove', updatePosition);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      className="magic-cursor"
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
    >
      <div className="cursor-ring"></div>
      <div className="cursor-dot"></div>
    </div>
  );
}