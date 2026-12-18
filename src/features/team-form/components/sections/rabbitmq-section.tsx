import { useFormContext } from "react-hook-form";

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

export function RabbitMqSection() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<TeamFormData>();

  const rabbitMqStatus = watch("rabbitMqStatus");
  const publishesEvents = watch("publishesEvents");
  const consumesEvents = watch("consumesEvents");

  const isRabbitMqUsed = rabbitMqStatus === "yes";

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">RabbitMQ</h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          اطلاعات مربوط به ارتباط رویدادمحور سرویس با سایر میکروسرویس‌ها را مشخص
          کنید.
        </p>
      </div>

      {/* RabbitMQ Usage */}
      <div className="space-y-2">
        <Label>آیا سرویس از RabbitMQ استفاده می‌کند؟</Label>

        <Select
          value={rabbitMqStatus}
          onValueChange={(value) => {
            const nextValue = value as TeamFormData["rabbitMqStatus"];

            setValue("rabbitMqStatus", nextValue, {
              shouldValidate: true,
            });

            if (nextValue !== "yes") {
              setValue("publishesEvents", "no");
              setValue("consumesEvents", "no");
              setValue("requiredEvents", "");
            }
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="وضعیت RabbitMQ را انتخاب کنید" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="yes">بله</SelectItem>
            <SelectItem value="no">خیر</SelectItem>
            <SelectItem value="not-specified">هنوز مشخص نشده است</SelectItem>
          </SelectContent>
        </Select>

        {errors.rabbitMqStatus && (
          <p className="text-sm text-destructive">
            {errors.rabbitMqStatus.message}
          </p>
        )}
      </div>

      {isRabbitMqUsed && (
        <div className="space-y-6 rounded-xl border p-4">
          {/* Publish Events */}
          <div className="space-y-2">
            <Label>آیا سرویس رویداد منتشر می‌کند؟</Label>

            <Select
              value={publishesEvents}
              onValueChange={(value) =>
                setValue(
                  "publishesEvents",
                  value as TeamFormData["publishesEvents"],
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
          </div>

          {/* Consume Events */}
          <div className="space-y-2">
            <Label>آیا سرویس رویداد دریافت می‌کند؟</Label>

            <Select
              value={consumesEvents}
              onValueChange={(value) =>
                setValue(
                  "consumesEvents",
                  value as TeamFormData["consumesEvents"],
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
          </div>

          {/* Required Events */}
          <div className="space-y-2">
            <Label htmlFor="requiredEvents">نام رویدادهای موردنیاز</Label>

            <Textarea
              id="requiredEvents"
              dir="ltr"
              placeholder={
                "مثلاً:\ncourse.enrollment.approved\nstudent.profile.updated"
              }
              {...register("requiredEvents")}
            />

            <p className="text-xs leading-6 text-muted-foreground">
              اگر رویدادهای موردنیاز را می‌شناسید، نام آن‌ها را وارد کنید. نام
              نهایی و قرارداد رویدادها توسط مدیر پروژه تعیین می‌شود.
            </p>
          </div>
        </div>
      )}

      {/* Additional Notes */}
      <div className="space-y-2">
        <Label htmlFor="rabbitMqNotes">توضیحات تکمیلی RabbitMQ</Label>

        <Textarea
          id="rabbitMqNotes"
          placeholder="نیازمندی‌ها، سناریوهای ارتباطی یا ابهامات خود را توضیح دهید."
          {...register("rabbitMqNotes")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          رویداد یعنی اتفاقی که در یک سرویس رخ می‌دهد و سرویس‌های دیگر باید از
          آن مطلع شوند؛ مانند تأیید درخواست حذف یک درس. از تعریف مستقل Exchange
          و Queue یا قرارداد جدید بدون هماهنگی با مدیر پروژه خودداری کنید.
        </p>
      </div>
    </section>
  );
}
