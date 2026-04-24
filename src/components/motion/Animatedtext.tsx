import * as motion from "motion/react-client";

interface AnimatedTextProps {
  text: string;
  className?: string;
}

const AnimatedText = ({ text, className }: AnimatedTextProps) => {
  const staggerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <motion.h2
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: {
          transition: { staggerChildren: 0.1 },
        },
      }}
      className={className}
    >
      {text.split("").map((char, idx) => (
        <motion.span variants={staggerVariants} key={idx}>
          {char}
        </motion.span>
      ))}
    </motion.h2>
  );
};

export default AnimatedText;
