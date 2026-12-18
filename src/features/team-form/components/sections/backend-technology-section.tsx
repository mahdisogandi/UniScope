import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { TeamFormData } from "../../types/team-form.types";

export function BackendTechnologySection() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<TeamFormData>();

  const programmingLanguage = watch("programmingLanguage");
  const packageManager = watch("packageManager");
  const backendNotFinalized = watch("backendNotFinalized");

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">فناوری‌های Backend</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          زبان برنامه‌نویسی، فریم‌ورک و ابزارهای مورد استفاده در توسعه Backend
          را مشخص کنید.
        </p>
      </div>

      {/* Programming Language */}
      <div className="space-y-2">
        <Label>زبان برنامه‌نویسی</Label>

        <Select
          value={programmingLanguage}
          onValueChange={(value) =>
            setValue(
              "programmingLanguage",
              value as TeamFormData["programmingLanguage"],
              { shouldValidate: true },
            )
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="زبان برنامه‌نویسی را انتخاب کنید" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="typescript">TypeScript</SelectItem>
            <SelectItem value="go">Go</SelectItem>
            <SelectItem value="python">Python</SelectItem>
            <SelectItem value="java">Java</SelectItem>
            <SelectItem value="php">PHP</SelectItem>
            <SelectItem value="csharp">C#</SelectItem>
            <SelectItem value="other">سایر</SelectItem>
          </SelectContent>
        </Select>

        {errors.programmingLanguage && (
          <p className="text-sm text-destructive">
            {errors.programmingLanguage.message}
          </p>
        )}
      </div>

      {programmingLanguage === "other" && (
        <div className="space-y-2">
          <Label htmlFor="programmingLanguageOther">
            نام زبان برنامه‌نویسی
          </Label>

          <Input
            id="programmingLanguageOther"
            placeholder="نام زبان را وارد کنید"
            {...register("programmingLanguageOther")}
          />

          {errors.programmingLanguageOther && (
            <p className="text-sm text-destructive">
              {errors.programmingLanguageOther.message}
            </p>
          )}
        </div>
      )}

      {/* Language Version */}
      <div className="space-y-2">
        <Label htmlFor="languageVersion">نسخه زبان برنامه‌نویسی</Label>

        <Input
          id="languageVersion"
          dir="ltr"
          placeholder="مثلاً 22.0 یا 1.24"
          {...register("languageVersion")}
        />

        {errors.languageVersion && (
          <p className="text-sm text-destructive">
            {errors.languageVersion.message}
          </p>
        )}
      </div>

      {/* Framework */}
      <div className="space-y-2">
        <Label htmlFor="framework">Framework</Label>

        <Input
          id="framework"
          dir="ltr"
          placeholder="مثلاً NestJS، Gin، Django، Laravel"
          {...register("framework")}
        />

        {errors.framework && (
          <p className="text-sm text-destructive">{errors.framework.message}</p>
        )}
      </div>

      {/* Framework Version */}
      <div className="space-y-2">
        <Label htmlFor="frameworkVersion">نسخه Framework</Label>

        <Input
          id="frameworkVersion"
          dir="ltr"
          placeholder="مثلاً 11.0"
          {...register("frameworkVersion")}
        />

        {errors.frameworkVersion && (
          <p className="text-sm text-destructive">
            {errors.frameworkVersion.message}
          </p>
        )}
      </div>

      {/* Package Manager */}
      <div className="space-y-2">
        <Label>Package Manager</Label>

        <Select
          value={packageManager}
          onValueChange={(value) =>
            setValue(
              "packageManager",
              value as TeamFormData["packageManager"],
              { shouldValidate: true },
            )
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Package Manager را انتخاب کنید" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="npm">npm</SelectItem>
            <SelectItem value="pnpm">pnpm</SelectItem>
            <SelectItem value="yarn">Yarn</SelectItem>
            <SelectItem value="pip">pip</SelectItem>
            <SelectItem value="composer">Composer</SelectItem>
            <SelectItem value="other">سایر</SelectItem>
          </SelectContent>
        </Select>

        {errors.packageManager && (
          <p className="text-sm text-destructive">
            {errors.packageManager.message}
          </p>
        )}
      </div>

      {packageManager === "other" && (
        <div className="space-y-2">
          <Label htmlFor="packageManagerOther">نام Package Manager</Label>

          <Input
            id="packageManagerOther"
            dir="ltr"
            placeholder="نام ابزار را وارد کنید"
            {...register("packageManagerOther")}
          />

          {errors.packageManagerOther && (
            <p className="text-sm text-destructive">
              {errors.packageManagerOther.message}
            </p>
          )}
        </div>
      )}

      {/* ORM */}
      <div className="space-y-2">
        <Label htmlFor="ormOrDatabaseLibrary">
          ORM یا کتابخانه دسترسی به دیتابیس
        </Label>

        <Input
          id="ormOrDatabaseLibrary"
          dir="ltr"
          placeholder="مثلاً Prisma، GORM، SQLAlchemy"
          {...register("ormOrDatabaseLibrary")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          ORM ابزاری برای ارتباط با دیتابیس از طریق کد است. اگر از ORM استفاده
          نمی‌کنید، نام کتابخانه دیتابیس یا عبارت «استفاده نمی‌شود» را وارد
          کنید.
        </p>

        {errors.ormOrDatabaseLibrary && (
          <p className="text-sm text-destructive">
            {errors.ormOrDatabaseLibrary.message}
          </p>
        )}
      </div>

      {/* Backend Finalization */}
      <div className="rounded-xl border p-4 space-y-3">
        <div className="flex items-start gap-3">
          <input
            id="backendNotFinalized"
            type="checkbox"
            className="mt-1 size-4 accent-primary"
            checked={backendNotFinalized}
            onChange={(event) =>
              setValue("backendNotFinalized", event.target.checked, {
                shouldValidate: true,
              })
            }
          />

          <div className="space-y-1">
            <Label htmlFor="backendNotFinalized" className="cursor-pointer">
              فناوری Backend هنوز نهایی نشده است.
            </Label>

            <p className="text-xs leading-6 text-muted-foreground">
              اگر هنوز درباره زبان، فریم‌ورک یا ابزارهای Backend تصمیم قطعی
              نگرفته‌اید، این گزینه را فعال کنید.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
