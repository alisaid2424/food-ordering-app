import EditUserForm from "@/components/forms/EditUserForm";
import AnimatedText from "@/components/motion/Animatedtext";
import { authOptions } from "@/server/auth";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";

const AdminPage = async () => {
  const session = await getServerSession(authOptions);
  const t = await getTranslations("profile");
  const title = t("title");

  return (
    <section
      aria-labelledby="admin-profile-heading"
      className="section-gap lg:w-3/4 mx-auto"
    >
      <div className="container">
        <h1 id="admin-profile-heading" className="sr-only">
          {title}
        </h1>

        <AnimatedText
          text={title}
          className="text-red-600 text-center font-bold text-4xl italic mb-10"
        />

        {session?.user && <EditUserForm user={session.user} />}
      </div>
    </section>
  );
};

export default AdminPage;
