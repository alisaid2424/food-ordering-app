import { getTranslations } from "next-intl/server";

const Footer = async () => {
  const t = await getTranslations();
  return (
    <footer className="text-center text-sm sm:text-base mb-12 pt-3 text-black bg-white h-[50px] shadow-top-md">
      &copy; {new Date().getFullYear()} {t("copyRight")}
    </footer>
  );
};

export default Footer;
