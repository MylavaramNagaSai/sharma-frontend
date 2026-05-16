import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({ children }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // When it enters the screen (scrolling down OR up), play animation!
        if (entry.isIntersecting) {
          setIsVisible(true);
        } 
        // When it leaves the screen, hide it so it is ready to pop up again
        else {
          setIsVisible(false);
        }
      },
      // threshold: 0.15 means it triggers when 15% of the section is visible
      { threshold: 0.15 } 
    );

    if (ref.current) observer.observe(ref.current);
    
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div ref={ref} className={isVisible ? "is-visible" : "hidden-section"}>
      {children}
    </div>
  );
}