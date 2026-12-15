"use client";

import routes from "@/utils/routes";
import { useState } from "react";
import { IoMenu, IoCloseSharp } from "react-icons/io5";
import ButtonCart from "./ButtonCart";
import ButtonAuth from "./ButtonAuth";
import { Session } from "next-auth";
import { UserRole } from "@prisma/client";
import BtnChangeLanguage from "./BtnChangeLanguage";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

interface NavBarProps {
  session: Session | null;
}

const NavBar = ({ session }: NavBarProps) => {
  const trans = useTranslations("navbar");
  const [toggle, setToggle] = useState(false);
  const pathname = usePathname();

  const links = [
    { title: trans("home"), href: routes.home },
    { title: trans("menu"), href: routes.menu },
    { title: trans("about"), href: routes.about },
    { title: trans("contact"), href: routes.contact },
  ];

  const isAdmin = session?.user.role === UserRole.ADMIN;
  const accountHref = isAdmin ? routes.admin : routes.profile;
  const isAccountActive =
    pathname.startsWith(routes.admin) || pathname.startsWith(routes.profile);

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;

  const linkFocusClass =
    "rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

  return (
    <nav
      aria-label="Main navigation"
      className="flex items-center justify-end lg:justify-between lg:flex-1"
    >
      {/* Mobile controls */}
      <div className="flex items-center gap-7 lg:hidden">
        <BtnChangeLanguage />
        <ButtonCart />

        <button
          type="button"
          onClick={() => setToggle((prev) => !prev)}
          aria-expanded={toggle}
          aria-controls="primary-navigation"
          aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
          className="text-3xl text-slate-800 hover:text-red-600 transition-colors rounded p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          {toggle ? (
            <IoCloseSharp aria-hidden="true" />
          ) : (
            <IoMenu aria-hidden="true" size={35} />
          )}
        </button>
      </div>

      {/* Navigation links */}
      <div
        id="primary-navigation"
        className="navLinksWraper py-10 px-10 max-lg:h-[calc(100vh-64px)] sm:px-16 lg:px-0 lg:py-0 flex flex-col gap-9 lg:flex-row items-start lg:items-center lg:justify-between lg:flex-1"
        style={{
          clipPath: toggle ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "",
        }}
      >
        <ul className="navLinks relative z-50 flex items-start lg:items-center flex-col lg:flex-row pb-3 lg:pb-0 gap-10">
          {links.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  onClick={() => setToggle(false)}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`${
                    active ? "text-red-600" : "text-black"
                  } hover:text-red-600 duration-200 transition-colors font-semibold ${linkFocusClass}`}
                >
                  {link.title}
                </Link>
              </li>
            );
          })}

          {session?.user && (
            <li>
              <Link
                href={accountHref}
                onClick={() => setToggle(false)}
                aria-current={isAccountActive ? "page" : undefined}
                className={`${
                  isAccountActive ? "text-red-600" : "text-black"
                } hover:text-red-600 duration-200 transition-colors font-semibold ${linkFocusClass}`}
              >
                {isAdmin ? trans("admin") : trans("profile")}
              </Link>
            </li>
          )}
        </ul>

        {/* Auth buttons */}
        <ButtonAuth onSetToggle={setToggle} session={session} />
      </div>

      {/* Desktop controls */}
      <div className="hidden lg:flex lg:items-center gap-7">
        <BtnChangeLanguage />
        <ButtonCart />
      </div>
    </nav>
  );
};

export default NavBar;
