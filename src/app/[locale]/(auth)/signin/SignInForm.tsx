"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema, TLoginType } from "@/utils/validationShemas";
import ButtonSpinner from "@/components/ButtonSpinner";
import { useTransition } from "react";
import { toast } from "react-toastify";
import Input from "@/components/forms/Input";
import { signIn } from "next-auth/react";
import routes from "@/utils/routes";
import { useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

type SignInFormProps = {
  t: {
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submit: string;
    loginSuccessful: string;
  };
};

const SignInForm = ({ t }: SignInFormProps) => {
  const router = useRouter();
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();
  const validation = useTranslations("validation");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TLoginType>({
    mode: "onBlur",
    resolver: zodResolver(LoginSchema(validation)),
  });

  const formSubmitHandler: SubmitHandler<TLoginType> = (data) => {
    startTransition(async () => {
      try {
        const res = await signIn("credentials", {
          email: data.email,
          password: data.password,
          locale,
          redirect: false,
        });

        if (res?.error) {
          const responseError = JSON.parse(res?.error).responseError;
          if (responseError) {
            toast.error(responseError);
          }
        }
        if (res?.ok) {
          toast.success(t.loginSuccessful);

          router.replace(`${routes.profile}`);
          router.refresh();
        }
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Something went wrong",
        );
      }
    });
  };

  const loadingLabel = locale === "ar" ? "جاري تسجيل الدخول" : "Signing in";

  return (
    <form
      onSubmit={handleSubmit(formSubmitHandler)}
      className="flex flex-col space-y-2"
    >
      <Input
        name="email"
        type="email"
        register={register}
        error={errors.email?.message}
        disabled={isPending}
        label={t.emailLabel}
        placeholder={t.emailPlaceholder}
      />
      <Input
        name="password"
        type="password"
        register={register}
        error={errors.password?.message}
        disabled={isPending}
        label={t.passwordLabel}
        placeholder={t.passwordPlaceholder}
      />

      <button
        type="submit"
        disabled={isPending}
        aria-label={isPending ? loadingLabel : t.submit}
        className="text-xl text-white !mt-5 bg-red-600 hover:bg-red-700 transition-colors py-2 rounded-lg font-semibold disabled:cursor-not-allowed disabled:opacity-55 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        {isPending ? <ButtonSpinner /> : t.submit}
      </button>
    </form>
  );
};

export default SignInForm;
