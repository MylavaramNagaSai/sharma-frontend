import { motion } from 'framer-motion';

// This container handles the "Staggering" automatically
export const RevealContainer = ({ children, className }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    // CRITICAL FIX: Changed 'once' to false. Now it animates every time!
    viewport={{ once: false, margin: "-50px" }} 
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.12, // The delay between each item popping up
        }
      }
    }}
    className={className}
    style={{ width: '100%' }}
  >
    {children}
  </motion.div>
);

// This handles the actual physics of the pop-up
export const RevealItem = ({ children, className }) => (
  <motion.div
    variants={{
      hidden: { 
        opacity: 0, 
        y: 40, 
        filter: 'blur(5px)' // Adds a premium focus-in effect
      },
      visible: {
        opacity: 1, 
        y: 0, 
        filter: 'blur(0px)',
        transition: { 
          type: "spring", // Real physics instead of CSS curves
          damping: 20,    // Controls the friction
          stiffness: 100  // Controls the speed
        }
      }
    }}
    className={className}
    style={{ width: '100%', display: 'flex', justifyContent: 'inherit' }}
  >
    {children}
  </motion.div>
);