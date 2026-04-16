"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ButtonSpinner from "@/components/ButtonSpinner";
import Input from "@/components/forms/Input";
import { Category } from "@prisma/client";
import { useTransition } from "react";
import {
  UpdateCategorySchema,
  UpdateCategoryType,
} from "@/utils/validationShemas";
import UploadImage from "@/components/UploadImage";
import { toast } from "react-toastify";
import { updateCategory } from "@/server/actions/category";
import routes from "@/utils/routes";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

interface EditCategoryFormProps {
  category: Category;
}
const EditCategoryForm = ({ category }: EditCategoryFormProps) => {
  const t = useTranslations("admin.categories.editCategory.form");
  const locale = useLocale();
  const validation = useTranslations("validation");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UpdateCategoryType>({
    mode: "onBlur",
    resolver: zodResolver(UpdateCategorySchema(validation)),
    defaultValues: {
      id: category.id ?? "",
      name: category.name ?? "",
      description: category.description ?? "",
      image: category.image ?? "",
    },
  });

  const formSubmitHandler: SubmitHandler<UpdateCategoryType> = (data) => {
    startTransition(async () => {
      try {
        const res = await updateCategory(data, locale);
        if (res.status && res.message) {
          if (res.status === 200) {
            toast.success(res.message);
            router.push(`${routes.categories}?pageNumber=1`);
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

  return (
    <form
      onSubmit={handleSubmit(formSubmitHandler)}
      className="flex flex-col md:flex-row gap-10"
    >
      <UploadImage<UpdateCategoryType>
        currentImage={category.image ?? ""}
        altImage={category.name ?? "Category-img"}
        setValue={setValue}
        errors={errors}
        name="image"
      />

      <div className="flex flex-col space-y-3 flex-1">
        <Input
          name="id"
          value={category.id}
          type="hidden"
          register={register}
        />

        <Input
          name="name"
          type="text"
          register={register}
          error={errors.name?.message}
          disabled={isPending}
          placeholder={t("name.placeholder")}
          label={t("name.label")}
        />

        <Input
          name="description"
          type="textarea"
          register={register}
          error={errors.description?.message}
          disabled={isPending}
          placeholder={t("description.placeholder")}
          label={t("description.label")}
          isTextArea={true}
        />

        <button
          type="submit"
          disabled={isPending}
          className="text-lg italic text-white bg-red-500 hover:bg-red-600 p-2 rounded-lg font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? <ButtonSpinner /> : t("submit")}
        </button>
      </div>
    </form>
  );
};

export default EditCategoryForm;
