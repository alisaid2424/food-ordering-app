import * as motion from "motion/react-client";

interface AnimatedRevealProps {
  children: React.ReactNode;
  className?: string;
}

const AnimatedReveal = ({ children, className }: AnimatedRevealProps) => {
  return (
    <motion.div
      initial={{ y: -30, opacity: 0, scale: 0.98 }}
      whileInView={{ y: 0, opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedReveal;
