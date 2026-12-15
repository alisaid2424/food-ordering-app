"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema, TRegisterType } from "@/utils/validationShemas";
import ButtonSpinner from "@/components/ButtonSpinner";
import { useTransition } from "react";
import { toast } from "react-toastify";
import Input from "@/components/forms/Input";
import routes from "@/utils/routes";
import { SignUpAction } from "@/server/actions/auth";
import { useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

type SignUpFormProps = {
  t: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    submit: string;
  };
};

const SignUpForm = ({ t }: SignUpFormProps) => {
  const router = useRouter();
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();
  const validation = useTranslations("validation");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TRegisterType>({
    mode: "onBlur",
    resolver: zodResolver(RegisterSchema(validation)),
  });

  const formSubmitHandler: SubmitHandler<TRegisterType> = (data) => {
    startTransition(async () => {
      try {
        const res = await SignUpAction(data, locale);
        if (res.status && res.message) {
          if (res.status === 201) {
            toast.success(res.message);
            router.replace(routes.login);
          } else {
            toast.error(res.message);
          }
        }
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Something went wrong",
        );
      }
    });
  };

  const loadingLabel =
    locale === "ar" ? "جاري إنشاء الحساب" : "Creating account";

  return (
    <form
      onSubmit={handleSubmit(formSubmitHandler)}
      className="flex flex-col space-y-2"
    >
      <Input
        name="username"
        type="text"
        register={register}
        error={errors.username?.message}
        disabled={isPending}
        label={t.nameLabel}
        placeholder={t.namePlaceholder}
      />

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

      <Input
        name="confirmPassword"
        type="password"
        register={register}
        error={errors.confirmPassword?.message}
        disabled={isPending}
        label={t.confirmPasswordLabel}
        placeholder={t.confirmPasswordPlaceholder}
      />

      <button
        type="submit"
        disabled={isPending}
        aria-label={isPending ? loadingLabel : t.submit}
        className="text-xl !mt-5 text-white bg-red-600 hover:bg-red-700 transition-colors py-2 rounded-lg font-semibold disabled:cursor-not-allowed disabled:opacity-55 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        {isPending ? <ButtonSpinner /> : t.submit}
      </button>
    </form>
  );
};

export default SignUpForm;
