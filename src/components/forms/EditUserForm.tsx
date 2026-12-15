"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Session } from "next-auth";
import { useState, useTransition } from "react";
import Input from "./Input";
import ButtonSpinner from "../ButtonSpinner";
import { TUpdateUserType, UpdateUserSchema } from "@/utils/validationShemas";
import { updateProfile } from "@/server/actions/profile";
import { toast } from "react-toastify";
import { UserRole } from "@prisma/client";
import UploadImage from "../UploadImage";
import { useSession } from "next-auth/react";
import routes from "@/utils/routes";
import { useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

interface EditUserFormProps {
  user: Session["user"];
}

const EditUserForm = ({ user }: EditUserFormProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isAdmin, setIsAdmin] = useState(user.role === UserRole.ADMIN);
  const session = useSession();
  const locale = useLocale();
  const t = useTranslations("profile.form");
  const validation = useTranslations("validation");

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TUpdateUserType>({
    mode: "onBlur",
    resolver: zodResolver(UpdateUserSchema(validation)),
    defaultValues: {
      name: user.name ?? "",
      email: user.email ?? "",
      phone: user.phone ?? "",
      streetAddress: user.streetAddress ?? "",
      postalCode: user.postalCode ?? "",
      city: user.city ?? "",
      country: user.country ?? "",
      image: user.image ?? "",
    },
  });

  const formSubmitHandler: SubmitHandler<TUpdateUserType> = (data) => {
    startTransition(async () => {
      try {
        const res = await updateProfile(data, locale);
        if (res.status && res.message) {
          if (res.status === 200) {
            if (session.data?.user.role === UserRole.ADMIN) {
              router.push(`${routes.users}?pageNumber=1`);
            } else {
              router.push(routes.profile);
            }
            toast.success(res.message);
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

  const handleToggleIsAdmin = () => {
    setIsAdmin((prev) => !prev);
    setValue("admin", !isAdmin);
  };

  const isArabic = locale === "ar";
  const formLabel = isArabic ? "تعديل الملف الشخصي" : "Edit profile form";
  const savingLabel = isArabic
    ? "جاري حفظ التعديلات"
    : "Saving profile changes";

  return (
    <form
      onSubmit={handleSubmit(formSubmitHandler)}
      aria-busy={isPending}
      aria-label={formLabel}
      className="flex flex-col md:flex-row gap-10"
    >
      <UploadImage<TUpdateUserType>
        currentImage={user.image ?? ""}
        altImage={user.name ?? "User"}
        setValue={setValue}
        errors={errors}
        name="image"
      />

      <div className="flex flex-col space-y-3 flex-1">
        <Input
          name="name"
          type="text"
          register={register}
          error={errors.name?.message}
          disabled={isPending}
          label={t("name.label")}
          placeholder={t("name.placeholder")}
        />

        <Input
          name="email"
          type="email"
          register={register}
          error={errors.email?.message}
          disabled={true}
          label={t("email.label")}
          placeholder={t("email.placeholder")}
        />

        <Input
          name="phone"
          type="text"
          register={register}
          error={errors.phone?.message}
          disabled={isPending}
          label={t("phone.label")}
          placeholder={t("phone.placeholder")}
        />

        <Input
          name="streetAddress"
          type="text"
          register={register}
          error={errors.streetAddress?.message}
          disabled={isPending}
          label={t("address.label")}
          placeholder={t("address.placeholder")}
        />

        <Input
          name="postalCode"
          type="text"
          register={register}
          error={errors.postalCode?.message}
          disabled={isPending}
          label={t("postalCode.label")}
          placeholder={t("postalCode.placeholder")}
        />

        <Input
          name="city"
          type="text"
          register={register}
          error={errors.city?.message}
          disabled={isPending}
          label={t("city.label")}
          placeholder={t("city.placeholder")}
        />

        <Input
          name="country"
          type="text"
          register={register}
          error={errors.country?.message}
          disabled={isPending}
          label={t("country.label")}
          placeholder={t("country.placeholder")}
        />

        {session.data?.user.role === UserRole.ADMIN && (
          <Input
            name="admin"
            type="checkbox"
            className="control-checkbox border-0 px-0 space-x-0"
            checked={isAdmin}
            register={register}
            onChange={handleToggleIsAdmin}
            label={t("admin")}
          />
        )}

        <button
          type="submit"
          disabled={isPending}
          aria-label={isPending ? savingLabel : t("save")}
          className="text-xl text-white bg-red-600 hover:bg-red-700 transition-colors py-2 rounded-lg font-semibold disabled:cursor-not-allowed disabled:opacity-55 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          {isPending ? <ButtonSpinner /> : t("save")}
        </button>
      </div>
    </form>
  );
};

export default EditUserForm;
