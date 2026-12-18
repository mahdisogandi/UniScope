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

export function ApiCommunicationSection() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<TeamFormData>();

  const apiPort = watch("apiPort");
  const implementsOpenApi = watch("implementsOpenApi");
  const jwtStatus = watch("jwtStatus");
  const needsServiceCommunication = watch("needsServiceCommunication");

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">API و ارتباط بین سرویس‌ها</h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          اطلاعات API و وابستگی‌های ارتباطی سرویس را مشخص کنید. این اطلاعات برای
          یکپارچه‌سازی میکروسرویس‌ها و تنظیم API Gateway ضروری هستند.
        </p>
      </div>

      {/* API Base Path */}
      <div className="space-y-2">
        <Label htmlFor="apiBasePath">API Base Path</Label>

        <Input
          id="apiBasePath"
          dir="ltr"
          placeholder="/api/v1/academic"
          {...register("apiBasePath")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          Base Path پیشوند مشترک APIهای سرویس است. برای مثال، اگر مسیر یک API
          برابر باشد با /api/v1/academic/courses، مقدار Base Path برابر
          /api/v1/academic خواهد بود.
        </p>

        {errors.apiBasePath && (
          <p className="text-sm text-destructive">
            {errors.apiBasePath.message}
          </p>
        )}
      </div>

      {/* API Port */}
      <div className="space-y-2">
        <Label htmlFor="apiPort">پورت API</Label>

        <Input
          id="apiPort"
          dir="ltr"
          inputMode="numeric"
          placeholder="مثلاً 3000 یا 8080"
          disabled={apiPort === "not-specified"}
          {...register("apiPort")}
        />

        <div className="flex items-center gap-2">
          <input
            id="apiPortNotSpecified"
            type="checkbox"
            className="size-4 accent-primary"
            checked={apiPort === "not-specified"}
            onChange={(event) =>
              setValue("apiPort", event.target.checked ? "not-specified" : "", {
                shouldValidate: true,
              })
            }
          />

          <Label
            htmlFor="apiPortNotSpecified"
            className="cursor-pointer text-sm"
          >
            هنوز مشخص نشده است
          </Label>
        </div>

        {errors.apiPort && (
          <p className="text-sm text-destructive">{errors.apiPort.message}</p>
        )}
      </div>

      {/* Health Check */}
      <div className="space-y-2">
        <Label htmlFor="healthCheckEndpoint">Health Check Endpoint</Label>

        <Input
          id="healthCheckEndpoint"
          dir="ltr"
          placeholder="/health یا /health/ready"
          {...register("healthCheckEndpoint")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          مسیری که برای بررسی سلامت و در دسترس بودن سرویس استفاده می‌شود.
        </p>

        {errors.healthCheckEndpoint && (
          <p className="text-sm text-destructive">
            {errors.healthCheckEndpoint.message}
          </p>
        )}
      </div>

      {/* OpenAPI */}
      <div className="space-y-2">
        <Label>آیا API سرویس از قرارداد OpenAPI پروژه پیروی می‌کند؟</Label>

        <Select
          value={implementsOpenApi}
          onValueChange={(value) =>
            setValue(
              "implementsOpenApi",
              value as TeamFormData["implementsOpenApi"],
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

        {errors.implementsOpenApi && (
          <p className="text-sm text-destructive">
            {errors.implementsOpenApi.message}
          </p>
        )}
      </div>

      {/* Services Called */}
      <div className="space-y-2">
        <Label htmlFor="servicesCalled">
          این سرویس به کدام سرویس‌ها درخواست ارسال می‌کند؟
        </Label>

        <Textarea
          id="servicesCalled"
          placeholder={
            "نام سرویس‌ها را وارد کنید؛ هر سرویس در یک خط\nمثلاً:\nIdentity Service\nAcademic Service"
          }
          {...register("servicesCalled")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          سرویس‌هایی را مشخص کنید که این سرویس برای دریافت اطلاعات یا انجام
          عملیات به آن‌ها درخواست ارسال می‌کند. اگر ارتباطی ندارد، خالی بگذارید.
        </p>
      </div>

      {/* Services Calling */}
      <div className="space-y-2">
        <Label htmlFor="servicesCalling">
          کدام سرویس‌ها به این سرویس درخواست ارسال می‌کنند؟
        </Label>

        <Textarea
          id="servicesCalling"
          placeholder={"نام سرویس‌ها را وارد کنید؛ هر سرویس در یک خط"}
          {...register("servicesCalling")}
        />

        <p className="text-xs leading-6 text-muted-foreground">
          سرویس‌هایی را مشخص کنید که به API این سرویس نیاز دارند.
        </p>
      </div>

      {/* JWT */}
      <div className="space-y-2">
        <Label>آیا سرویس از JWT استفاده می‌کند؟</Label>

        <Select
          value={jwtStatus}
          onValueChange={(value) =>
            setValue("jwtStatus", value as TeamFormData["jwtStatus"], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="وضعیت JWT را انتخاب کنید" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="yes">بله</SelectItem>
            <SelectItem value="no">خیر</SelectItem>
            <SelectItem value="needs-review">نیاز به بررسی دارد</SelectItem>
          </SelectContent>
        </Select>

        {errors.jwtStatus && (
          <p className="text-sm text-destructive">{errors.jwtStatus.message}</p>
        )}
      </div>

      {/* Service-to-Service Communication */}
      <div className="space-y-2">
        <Label>آیا سرویس به ارتباط Service-to-Service نیاز دارد؟</Label>

        <Select
          value={needsServiceCommunication}
          onValueChange={(value) =>
            setValue(
              "needsServiceCommunication",
              value as TeamFormData["needsServiceCommunication"],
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
            <SelectItem value="unknown">هنوز مشخص نیست</SelectItem>
          </SelectContent>
        </Select>

        {errors.needsServiceCommunication && (
          <p className="text-sm text-destructive">
            {errors.needsServiceCommunication.message}
          </p>
        )}
      </div>
    </section>
  );
}
