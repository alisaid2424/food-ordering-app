import type { Metadata } from "next";
import EditUserForm from "@/components/forms/EditUserForm";
import AnimatedText from "@/components/motion/Animatedtext";
import { authOptions } from "@/server/auth";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("profile");

  return {
    title: t("title"),
    description: "Manage your profile information and delivery address.",
    robots: {
      index: false,
      follow: false,
    },
  };
}

const ProfilePage = async () => {
  const session = await getServerSession(authOptions);
  const t = await getTranslations("profile");

  return (
    <section aria-label={t("title")} className="section-gap lg:w-3/4 mx-auto">
      <div className="container">
        <AnimatedText
          text={t("title")}
          className="text-red-600 text-center font-bold text-4xl italic mb-10"
        />

        {session?.user && <EditUserForm user={session.user} />}
      </div>
    </section>
  );
};

export default ProfilePage;
