import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { TeamFormData } from "../../types/team-form.types";

export function TeamInformationSection() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<TeamFormData>();

  const developmentStatus = watch("developmentStatus");

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">اطلاعات تیم و سرویس</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          اطلاعات اولیه تیم، مخزن کد و وضعیت توسعه سرویس را وارد کنید.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="teamMembers">اعضای تیم</Label>
        <Textarea
          id="teamMembers"
          placeholder="نام اعضای تیم را وارد کنید؛ هر عضو در یک خط"
          {...register("teamMembers")}
        />
        {errors.teamMembers && (
          <p className="text-sm text-destructive">
            {errors.teamMembers.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="githubUsernames">نام کاربری GitHub اعضا</Label>
        <Textarea
          id="githubUsernames"
          dir="ltr"
          placeholder="username1&#10;username2"
          {...register("githubUsernames")}
        />
        {errors.githubUsernames && (
          <p className="text-sm text-destructive">
            {errors.githubUsernames.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="repositoryUrl">آدرس Repository</Label>
        <Input
          id="repositoryUrl"
          type="url"
          dir="ltr"
          placeholder="https://github.com/organization/repository"
          {...register("repositoryUrl")}
        />
        {errors.repositoryUrl && (
          <p className="text-sm text-destructive">
            {errors.repositoryUrl.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="developmentStatus">وضعیت توسعه سرویس</Label>

        <Select
          value={developmentStatus}
          onValueChange={(value) =>
            setValue(
              "developmentStatus",
              value as TeamFormData["developmentStatus"],
              { shouldValidate: true },
            )
          }
        >
          <SelectTrigger id="developmentStatus">
            <SelectValue placeholder="وضعیت توسعه را انتخاب کنید" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="not-started">شروع نشده</SelectItem>
            <SelectItem value="in-development">در حال توسعه</SelectItem>
            <SelectItem value="initial-version-ready">
              نسخه اولیه آماده است
            </SelectItem>
            <SelectItem value="completed">تکمیل شده</SelectItem>
          </SelectContent>
        </Select>

        {errors.developmentStatus && (
          <p className="text-sm text-destructive">
            {errors.developmentStatus.message}
          </p>
        )}
      </div>
    </section>
  );
}
