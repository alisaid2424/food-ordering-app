import { Link } from "@/i18n/navigation";
import routes from "@/utils/routes";
import { getTranslations } from "next-intl/server";

const Logo = async () => {
  const trans = await getTranslations();

  return (
    <Link
      href={routes.home}
      aria-label={trans("logo")}
      className="text-red-600 hover:text-red-700 transition-colors font-semibold text-2xl rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
    >
      <span aria-hidden="true">🍕</span> {trans("logo")}
    </Link>
  );
};

export default Logo;
