"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const languages = [
  { code: "en", label: "English (EN)" },
  { code: "ar", label: "العربية (AR)" },
];

const BtnChangeLanguage = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const changeLanguage = (lng: string) => {
    setOpen(false);
    if (lng !== locale) {
      router.replace(`${pathname}${window.location.search}`, { locale: lng });
    }
  };

  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative z-50">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Change language"
        aria-expanded={open}
        className="flex size-9 items-center justify-center rounded-full text-slate-700 hover:bg-red-600 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="23"
          height="23"
          viewBox="0 0 23 23"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 8 6 6" />
          <path d="m4 14 6-6 2-3" />
          <path d="M2 5h12" />
          <path d="M7 2h1" />
          <path d="m22 22-5-10-5 10" />
          <path d="M14 18h6" />
        </svg>
      </button>

      {open && (
        <div className="absolute mt-2 end-0 w-40 bg-white border border-gray-100 rounded-lg shadow-xl overflow-hidden">
          {languages.map(({ code, label }) => {
            const active = locale === code;
            return (
              <button
                key={code}
                type="button"
                lang={code}
                aria-current={active ? "true" : undefined}
                onClick={() => changeLanguage(code)}
                className={`flex w-full px-4 py-2.5 text-sm items-center justify-between transition-colors ${
                  active
                    ? "bg-red-50 text-red-600 font-semibold"
                    : "text-slate-800 hover:bg-red-50 hover:text-red-600"
                }`}
              >
                <span>{label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-red-600"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BtnChangeLanguage;
