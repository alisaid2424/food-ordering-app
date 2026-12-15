import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { FaClock, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Logo from "./Logo";

const Footer = async () => {
  const t = await getTranslations();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: t("navbar.home") },
    { href: "/menu", label: t("navbar.menu") },
    { href: "/about", label: t("navbar.about") },
    { href: "/contact", label: t("navbar.contact") },
  ];

  const accountLinks = [
    { href: "/profile", label: t("navbar.profile") },
    { href: "/cart", label: t("cart.title") },
    { href: "/admin", label: t("navbar.admin") },
  ];

  return (
    <footer
      aria-label={t("logo")}
      className="bg-white text-gray-800 border-t border-gray-200"
    >
      <div className="container py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Logo />

            <p className="text-sm text-gray-600 leading-relaxed">
              {t("home.hero.description")}
            </p>
          </div>

          <nav aria-label={t("navbar.menu")} className="space-y-3">
            <h2 className="text-base font-semibold text-gray-900">
              {t("navbar.home")}
            </h2>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("navbar.profile")} className="space-y-3">
            <h2 className="text-base font-semibold text-gray-900">
              {t("navbar.profile")}
            </h2>
            <ul className="space-y-2 text-sm">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="text-base font-semibold text-gray-900">
              {t("home.contact.contactUs")}
            </h2>
            <p className="text-xs text-gray-500">
              {t("home.contact.Don'tHesitate")}
            </p>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li className="flex items-center gap-2.5">
                <FaClock aria-hidden="true" className="text-red-600 shrink-0" />
                <span dir="ltr">10:00 AM – 11:30 PM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt
                  aria-hidden="true"
                  className="text-red-600 shrink-0"
                />
                <a
                  href="tel:+201000000000"
                  dir="ltr"
                  className="hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 rounded-sm"
                >
                  +20 100 000 0000
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope
                  aria-hidden="true"
                  className="text-red-600 shrink-0"
                />
                <a
                  href="mailto:info@pizza.com"
                  dir="ltr"
                  className="hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 rounded-sm"
                >
                  info@pizza.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs sm:text-sm text-gray-600">
          &copy; {currentYear} {t("logo")} — {t("copyRight")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
