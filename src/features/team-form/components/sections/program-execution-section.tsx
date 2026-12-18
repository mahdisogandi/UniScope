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

export function ProgramExecutionSection() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<TeamFormData>();

  const buildRequired = watch("buildRequired");
  const applicationPort = watch("applicationPort");

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">نحوه اجرای برنامه</h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          دستورهای نصب، اجرا و Build سرویس را وارد کنید. این اطلاعات برای
          آماده‌سازی Docker و استقرار سرویس‌ها ضروری هستند.
        </p>
      </div>

      {/* Install Command */}
      <div className="space-y-2">
        <Label htmlFor="installCommand">دستور نصب وابستگی‌ها</Label>

        <Input
          id="installCommand"
          dir="ltr"
          placeholder="مثلاً npm install"
          {...register("installCommand")}
        />

        {errors.installCommand && (
          <p className="text-sm text-destructive">
            {errors.installCommand.message}
          </p>
        )}
      </div>

      {/* Development Command */}
      <div className="space-y-2">
        <Label htmlFor="developmentCommand">دستور اجرای محیط توسعه</Label>

        <Input
          id="developmentCommand"
          dir="ltr"
          placeholder="مثلاً npm run dev"
          {...register("developmentCommand")}
        />

        {errors.developmentCommand && (
          <p className="text-sm text-destructive">
            {errors.developmentCommand.message}
          </p>
        )}
      </div>

      {/* Build Required */}
      <div className="space-y-3">
        <Label>آیا برنامه نیاز به Build دارد؟</Label>

        <Select
          value={buildRequired}
          onValueChange={(value) =>
            setValue("buildRequired", value as TeamFormData["buildRequired"], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="وضعیت Build را انتخاب کنید" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="yes">بله</SelectItem>
            <SelectItem value="no">خیر</SelectItem>
            <SelectItem value="unknown">هنوز مشخص نیست</SelectItem>
          </SelectContent>
        </Select>

        {errors.buildRequired && (
          <p className="text-sm text-destructive">
            {errors.buildRequired.message}
          </p>
        )}
      </div>

      {/* Build Command */}
      {buildRequired === "yes" && (
        <div className="space-y-2">
          <Label htmlFor="buildCommand">دستور Build</Label>

          <Input
            id="buildCommand"
            dir="ltr"
            placeholder="مثلاً npm run build"
            {...register("buildCommand")}
          />

          <p className="text-xs text-muted-foreground">
            دستوری که نسخه قابل استقرار برنامه را تولید می‌کند.
          </p>

          {errors.buildCommand && (
            <p className="text-sm text-destructive">
              {errors.buildCommand.message}
            </p>
          )}
        </div>
      )}

      {/* Production Command */}
      <div className="space-y-2">
        <Label htmlFor="productionCommand">دستور اجرای محیط Production</Label>

        <Input
          id="productionCommand"
          dir="ltr"
          placeholder="مثلاً npm run start"
          {...register("productionCommand")}
        />

        {errors.productionCommand && (
          <p className="text-sm text-destructive">
            {errors.productionCommand.message}
          </p>
        )}
      </div>

      {/* Application Port */}
      <div className="space-y-2">
        <Label htmlFor="applicationPort">پورت داخلی برنامه</Label>

        <Input
          id="applicationPort"
          dir="ltr"
          inputMode="numeric"
          placeholder="مثلاً 3000"
          disabled={applicationPort === "not-specified"}
          {...register("applicationPort")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          منظور پورتی است که برنامه داخل محیط اجرا روی آن Listen می‌کند؛ نه
          پورتی که کاربر در مرورگر وارد می‌کند. اگر هنوز مشخص نشده، گزینه زیر را
          فعال کنید.
        </p>

        <div className="flex items-center gap-2">
          <input
            id="portNotSpecified"
            type="checkbox"
            className="size-4 accent-primary"
            checked={applicationPort === "not-specified"}
            onChange={(event) =>
              setValue(
                "applicationPort",
                event.target.checked ? "not-specified" : "",
                { shouldValidate: true },
              )
            }
          />

          <Label htmlFor="portNotSpecified" className="cursor-pointer text-sm">
            هنوز مشخص نشده است
          </Label>
        </div>

        {errors.applicationPort && (
          <p className="text-sm text-destructive">
            {errors.applicationPort.message}
          </p>
        )}
      </div>
    </section>
  );
}
