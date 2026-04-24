import * as motion from "motion/react-client";

type MotionImageProps = {
  children: React.ReactNode;
  className?: string;
};
const MotionImage = ({ children, className }: MotionImageProps) => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      whileInView={{ scale: 1.03 }}
      exit={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        type: "spring",
        stiffness: 150,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default MotionImage;
