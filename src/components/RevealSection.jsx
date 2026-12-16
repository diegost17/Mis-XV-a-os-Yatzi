
import { motion } from "framer-motion";

function RevealSection({ children, className = "" }) {

  return (
    <motion.section
      className={className}

      initial={{
        opacity: 0,
        y: 50
      }}

      whileInView={{
        opacity: 1,
        y: 0
      }}

      viewport={{
        once: true,
        amount: 0.2
      }}

      transition={{
        duration: 0.9,
        ease: "easeOut"
      }}
    >
      {children}
    </motion.section>
  );
}

export default RevealSection;
