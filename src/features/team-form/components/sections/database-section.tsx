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

export function DatabaseSection() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<TeamFormData>();

  const needsDatabase = watch("needsDatabase");
  const databaseType = watch("databaseType");
  const hasMigrations = watch("hasMigrations");

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">دیتابیس و وابستگی‌ها</h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          اطلاعات دیتابیس و ابزارهای خارجی موردنیاز برای اجرای سرویس را مشخص
          کنید.
        </p>
      </div>

      {/* Database Requirement */}
      <div className="space-y-2">
        <Label>آیا سرویس به دیتابیس نیاز دارد؟</Label>

        <Select
          value={needsDatabase}
          onValueChange={(value) => {
            const nextValue = value as TeamFormData["needsDatabase"];

            setValue("needsDatabase", nextValue, {
              shouldValidate: true,
            });

            if (nextValue === "no") {
              setValue("databaseType", "");
              setValue("databaseTypeOther", "");
              setValue("databaseVersion", "");
              setValue("databaseLibrary", "");
              setValue("hasMigrations", "no");
              setValue("migrationCommand", "");
            }
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="پاسخ را انتخاب کنید" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="yes">بله</SelectItem>
            <SelectItem value="no">خیر</SelectItem>
          </SelectContent>
        </Select>

        {errors.needsDatabase && (
          <p className="text-sm text-destructive">
            {errors.needsDatabase.message}
          </p>
        )}
      </div>

      {needsDatabase === "yes" && (
        <div className="space-y-6 rounded-xl border p-4">
          {/* Database Type */}
          <div className="space-y-2">
            <Label>نوع دیتابیس</Label>

            <Select
              value={databaseType}
              onValueChange={(value) =>
                setValue(
                  "databaseType",
                  value as TeamFormData["databaseType"],
                  { shouldValidate: true },
                )
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="نوع دیتابیس را انتخاب کنید" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="postgresql">PostgreSQL</SelectItem>
                <SelectItem value="mysql">MySQL</SelectItem>
                <SelectItem value="mongodb">MongoDB</SelectItem>
                <SelectItem value="redis">Redis</SelectItem>
                <SelectItem value="other">سایر</SelectItem>
              </SelectContent>
            </Select>

            {errors.databaseType && (
              <p className="text-sm text-destructive">
                {errors.databaseType.message}
              </p>
            )}
          </div>

          {/* Other Database */}
          {databaseType === "other" && (
            <div className="space-y-2">
              <Label htmlFor="databaseTypeOther">نام دیتابیس</Label>

              <Input
                id="databaseTypeOther"
                dir="ltr"
                placeholder="نام دیتابیس را وارد کنید"
                {...register("databaseTypeOther")}
              />

              {errors.databaseTypeOther && (
                <p className="text-sm text-destructive">
                  {errors.databaseTypeOther.message}
                </p>
              )}
            </div>
          )}

          {/* Database Version */}
          <div className="space-y-2">
            <Label htmlFor="databaseVersion">نسخه دیتابیس</Label>

            <Input
              id="databaseVersion"
              dir="ltr"
              placeholder="مثلاً PostgreSQL 17"
              {...register("databaseVersion")}
            />

            {errors.databaseVersion && (
              <p className="text-sm text-destructive">
                {errors.databaseVersion.message}
              </p>
            )}
          </div>

          {/* Database Library */}
          <div className="space-y-2">
            <Label htmlFor="databaseLibrary">ORM یا کتابخانه دیتابیس</Label>

            <Input
              id="databaseLibrary"
              dir="ltr"
              placeholder="مثلاً Prisma، GORM، Mongoose"
              {...register("databaseLibrary")}
            />

            {errors.databaseLibrary && (
              <p className="text-sm text-destructive">
                {errors.databaseLibrary.message}
              </p>
            )}
          </div>

          {/* Migrations */}
          <div className="space-y-2">
            <Label>آیا سرویس Migration دارد؟</Label>

            <Select
              value={hasMigrations}
              onValueChange={(value) =>
                setValue(
                  "hasMigrations",
                  value as TeamFormData["hasMigrations"],
                  { shouldValidate: true },
                )
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="پاسخ را انتخاب کنید" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="yes">بله</SelectItem>
                <SelectItem value="no">خیر</SelectItem>
              </SelectContent>
            </Select>

            {errors.hasMigrations && (
              <p className="text-sm text-destructive">
                {errors.hasMigrations.message}
              </p>
            )}
          </div>

          {/* Migration Command */}
          {hasMigrations === "yes" && (
            <div className="space-y-2">
              <Label htmlFor="migrationCommand">دستور اجرای Migration</Label>

              <Input
                id="migrationCommand"
                dir="ltr"
                placeholder="مثلاً npx prisma migrate deploy"
                {...register("migrationCommand")}
              />

              {errors.migrationCommand && (
                <p className="text-sm text-destructive">
                  {errors.migrationCommand.message}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* External Tools */}
      <div className="space-y-2">
        <Label htmlFor="externalTools">
          ابزارها و سرویس‌های خارجی موردنیاز
        </Label>

        <Textarea
          id="externalTools"
          placeholder={"مثلاً:\nRedis برای Cache\nRabbitMQ برای Message Broker"}
          {...register("externalTools")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          ابزارها و سرویس‌هایی که برای اجرای صحیح برنامه لازم هستند را وارد
          کنید؛ مانند Redis، RabbitMQ یا سایر سرویس‌های زیرساختی. اگر وابستگی
          خارجی ندارید، این قسمت را خالی بگذارید.
        </p>
      </div>
    </section>
  );
}
