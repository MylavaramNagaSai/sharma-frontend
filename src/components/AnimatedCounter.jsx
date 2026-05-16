import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';

export default function AnimatedCounter({ target, suffix = "", delayMs = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [displayValue, setDisplayValue] = useState(0);

  // 1. Detect when the counter enters or leaves the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false); // Resets when out of view
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  // 2. Run the Framer Motion counting animation
  useEffect(() => {
    if (isVisible) {
      // Animate from 0 to the target number
      const controls = animate(0, target, {
        duration: 1.5, // How long the counting takes (1.5 seconds)
        delay: delayMs / 1000, // Convert milliseconds to seconds for Framer
        ease: "easeOut", // Starts fast, slows down smoothly at the end
        onUpdate(value) {
          setDisplayValue(Math.floor(value));
        },
      });
      
      return () => controls.stop();
    } else {
      // Instantly reset to 0 when scrolled out of view so it's ready to go again
      setDisplayValue(0);
    }
  }, [isVisible, target, delayMs]);

  // Smart formatting for millions (e.g., 1000000 becomes 1M)
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(0) + "M";
    return num;
  };

  return (
    <span ref={ref}>
      {formatNumber(displayValue)}{suffix}
    </span>
  );
}