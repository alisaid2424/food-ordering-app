import type { Metadata } from "next";
import Contact from "@/components/Contact";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const title = isArabic ? "تواصل معنا" : "Contact Us";
  const description = isArabic
    ? "تواصل معنا لأي استفسارات أو ملاحظات أو طلبات خاصة، وسعداء بخدمتك دائماً."
    : "Get in touch with us for questions, feedback, or support. We are always happy to help.";

  return {
    title,
    description,
  };
}

const ContactPage = async ({ params }: ContactPageProps) => {
  const { locale } = await params;
  const isArabic = locale === "ar";

  return (
    <section
      aria-label={isArabic ? "تواصل معنا" : "Contact us"}
      className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)]"
    >
      <Contact />
    </section>
  );
};

export default ContactPage;
