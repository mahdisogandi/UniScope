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

export function DockerDeploymentSection() {
  const { register, setValue, watch } = useFormContext<TeamFormData>();

  const hasDockerfile = watch("hasDockerfile");
  const hasRunWithDocker = watch("hasRunWithDocker");
  const needsPersistentStorage = watch("needsPersistentStorage");
  const needsUserUploads = watch("needsUserUploads");

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Docker و استقرار</h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          وضعیت آمادگی سرویس برای اجرا در محیط Docker و نیازمندی‌های ذخیره‌سازی
          و استقرار را مشخص کنید.
        </p>
      </div>

      {/* Dockerfile */}
      <div className="space-y-2">
        <Label>آیا Dockerfile نوشته شده است؟</Label>

        <Select
          value={hasDockerfile}
          onValueChange={(value) =>
            setValue("hasDockerfile", value as TeamFormData["hasDockerfile"], {
              shouldValidate: true,
            })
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

      {/* Docker Execution */}
      <div className="space-y-2">
        <Label>آیا سرویس قبلاً با Docker اجرا شده است؟</Label>

        <Select
          value={hasRunWithDocker}
          onValueChange={(value) =>
            setValue(
              "hasRunWithDocker",
              value as TeamFormData["hasRunWithDocker"],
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

      {/* Persistent Storage */}
      <div className="space-y-2">
        <Label>
          آیا برنامه برای ذخیره اطلاعات به فایل یا پوشه دائمی نیاز دارد؟
        </Label>

        <Select
          value={needsPersistentStorage}
          onValueChange={(value) =>
            setValue(
              "needsPersistentStorage",
              value as TeamFormData["needsPersistentStorage"],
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

        <p className="text-xs leading-6 text-muted-foreground">
          اگر برنامه اطلاعاتی را در فایل سیستم ذخیره می‌کند، باید محل ذخیره‌سازی
          مشخص شود تا با حذف کانتینر اطلاعات از بین نروند.
        </p>
      </div>

      {/* User Uploads */}
      <div className="space-y-2">
        <Label>آیا سرویس به فایل‌های آپلودشده توسط کاربران نیاز دارد؟</Label>

        <Select
          value={needsUserUploads}
          onValueChange={(value) =>
            setValue(
              "needsUserUploads",
              value as TeamFormData["needsUserUploads"],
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

      {/* Production Settings */}
      <div className="space-y-2">
        <Label htmlFor="productionSettings">
          تنظیمات و وابستگی‌های خاص Production
        </Label>

        <Textarea
          id="productionSettings"
          placeholder={
            "تنظیمات خاص محیط Production را وارد کنید.\nمثلاً:\n- Environment Variables\n- نیاز به فایل تنظیمات خاص\n- نیاز به دسترسی شبکه"
          }
          {...register("productionSettings")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          هر تنظیم یا وابستگی خاصی که برای اجرای سرویس در محیط Production لازم
          است را توضیح دهید. اطلاعات محرمانه، رمز عبور یا کلیدهای API را در این
          قسمت وارد نکنید.
        </p>
      </div>

      {/* Docker Readiness Summary */}
      <div className="rounded-xl border bg-muted/30 p-4 space-y-3">
        <h3 className="font-semibold text-sm">وضعیت فعلی Docker</h3>

        <div className="space-y-2 text-sm text-muted-foreground">
          <p>
            Dockerfile:{" "}
            <span className="font-medium text-foreground">
              {hasDockerfile === "yes" ? "نوشته شده" : "نوشته نشده"}
            </span>
          </p>

          <p>
            اجرای قبلی با Docker:{" "}
            <span className="font-medium text-foreground">
              {hasRunWithDocker === "yes" ? "بله" : "خیر"}
            </span>
          </p>

          <p>
            ذخیره‌سازی دائمی:{" "}
            <span className="font-medium text-foreground">
              {needsPersistentStorage === "yes" ? "موردنیاز" : "موردنیاز نیست"}
            </span>
          </p>

          <p>
            فایل‌های آپلودی:{" "}
            <span className="font-medium text-foreground">
              {needsUserUploads === "yes" ? "موردنیاز" : "موردنیاز نیست"}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
