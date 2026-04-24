import EditUserForm from "@/components/forms/EditUserForm";
import AnimatedText from "@/components/motion/Animatedtext";
import { authOptions } from "@/server/auth";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";

const ProfilePage = async () => {
  const session = await getServerSession(authOptions);
  const t = await getTranslations("profile");

  return (
    <main>
      <section className="section-gap lg:w-3/4 mx-auto">
        <div className="container">
          <AnimatedText
            text={t("title")}
            className="text-red-500 text-center font-bold text-4xl italic mb-10"
          />

          {session?.user && <EditUserForm user={session.user} />}
        </div>
      </section>
    </main>
  );
};

export default ProfilePage;
