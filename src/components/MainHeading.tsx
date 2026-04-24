import AnimatedReveal from "./motion/Animatedreveal";
import AnimatedText from "./motion/Animatedtext";

interface MainHeadingProps {
  title: string;
  subTitle: string;
}

const MainHeading = ({ title, subTitle }: MainHeadingProps) => {
  return (
    <>
      <AnimatedReveal className="uppercase text-gray-500 font-semibold leading-4 text-sm">
        {subTitle}
      </AnimatedReveal>

      <AnimatedText
        text={title}
        className="text-red-500 font-bold text-3xl sm:text-4xl italic"
      />
    </>
  );
};

export default MainHeading;
