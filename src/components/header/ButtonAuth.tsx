"use client";

import routes from "@/utils/routes";
import { Session } from "next-auth";
import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useCartStore } from "@/store/cartSlice";
import { useState } from "react";

interface ButtonAuthProps {
  onSetToggle: React.Dispatch<React.SetStateAction<boolean>>;
  session: Session | null;
}

const ButtonAuth = ({ onSetToggle, session }: ButtonAuthProps) => {
  const trans = useTranslations("navbar");
  const router = useRouter();
  const pathname = usePathname();
  const cleanUpCart = useCartStore((state) => state.cleanUpCart);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut({ redirect: false });
      cleanUpCart();
      onSetToggle(false);
      router.push(routes.home);
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  };

  const isLoginActive = pathname.startsWith(routes.login);
  const isRegisterActive = pathname.startsWith(routes.register);
  const focusClass =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

  return (
    <>
      {session?.user ? (
        <button
          type="button"
          disabled={isSigningOut}
          aria-busy={isSigningOut}
          onClick={handleSignOut}
          className={`btnAuth disabled:cursor-not-allowed disabled:opacity-60 ${focusClass}`}
        >
          {trans("signOut")}
        </button>
      ) : (
        <div className="flex items-center gap-7">
          <Link
            href={routes.login}
            onClick={() => onSetToggle(false)}
            aria-current={isLoginActive ? "page" : undefined}
            className={`${
              isLoginActive ? "text-red-600" : "text-slate-900"
            } font-semibold text-base hover:text-red-600 transition-colors rounded ${focusClass}`}
          >
            {trans("login")}
          </Link>

          <Link
            href={routes.register}
            onClick={() => onSetToggle(false)}
            aria-current={isRegisterActive ? "page" : undefined}
            className={`btnAuth ${focusClass}`}
          >
            {trans("register")}
          </Link>
        </div>
      )}
    </>
  );
};

export default ButtonAuth;
