"use client";

import routes from "@/utils/routes";
import MainHeading from "./MainHeading";
import { useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const About = () => {
  const t = useTranslations("home.about");
  const containerRef = useRef(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 250);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isMobile ? ["start 80%", "end start"] : ["start end", "end end"],
  });

  const paragraphOneValue = useTransform(
    scrollYProgress,
    [0, 1],
    ["-100%", "0%"]
  );

  const paragraphTwoValue = useTransform(
    scrollYProgress,
    [0, 1],
    ["100%", "0%"]
  );

  const paragraphThreeValue = useTransform(
    scrollYProgress,
    [0, 1],
    ["-100%", "0%"]
  );

  return (
    <section className="section-gap" id={routes.about} ref={containerRef}>
      <div className="container text-center">
        <MainHeading subTitle={t("ourStory")} title={t("aboutUs")} />
        <div className="text-gray-600 max-w-md mx-auto mt-4 flex flex-col gap-5 overflow-hidden">
          <motion.p style={{ translateX: paragraphOneValue }}>
            {t("descriptions.one")}
          </motion.p>
          <motion.p style={{ translateX: paragraphTwoValue }}>
            {t("descriptions.two")}
          </motion.p>
          <motion.p style={{ translateX: paragraphThreeValue }}>
            {t("descriptions.three")}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default About;
