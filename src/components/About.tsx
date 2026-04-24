import routes from "@/utils/routes";
import MainHeading from "./MainHeading";
import { useTranslations } from "next-intl";
import * as motion from "motion/react-client";

const About = () => {
  const t = useTranslations("home.about");
  const slideIn = (direction = "left") => ({
    initial: { x: direction === "left" ? "-100%" : "100%", opacity: 0 },
    whileInView: { x: "0", opacity: 1 },
    viewport: { once: true },
    transition: { duration: 0.8 },
  });

  return (
    <section className="section-gap" id={routes.about}>
      <div className="container text-center">
        <MainHeading subTitle={t("ourStory")} title={t("aboutUs")} />

        <div className="text-gray-600 max-w-md mx-auto mt-4 flex flex-col gap-5">
          <motion.p {...slideIn("left")}>{t("descriptions.one")}</motion.p>
          <motion.p {...slideIn("right")}>{t("descriptions.two")}</motion.p>
          <motion.p {...slideIn("left")}>{t("descriptions.three")}</motion.p>
        </div>
      </div>
    </section>
  );
};

export default About;
