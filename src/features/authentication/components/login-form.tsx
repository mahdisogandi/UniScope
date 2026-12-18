import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, KeyRound, LockKeyhole, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { authService } from "../services/auth.service";

export function LoginForm() {
  const navigate = useNavigate();

  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isLoading) return;

    const trimmedCode = accessCode.trim();

    if (!trimmedCode) {
      setError("لطفاً کد اختصاصی خود را وارد کنید.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const result = await authService.login({
        accessCode: trimmedCode,
      });

      if (!result.success) {
        setError(result.message);
        return;
      }

      navigate("/team", { replace: true });
    } catch {
      setError("ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="access-code" className="text-sm font-medium">
          کد اختصاصی ورود
        </Label>

        <div className="relative">
          <KeyRound
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
          />

          <Input
            id="access-code"
            type="password"
            value={accessCode}
            onChange={(event) => {
              setAccessCode(event.target.value);
              setError("");
            }}
            placeholder="کد اختصاصی خود را وارد کنید"
            autoComplete="current-password"
            disabled={isLoading}
            className="h-12 pr-10 pl-4 text-left tracking-widest"
            dir="ltr"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isLoading} className="h-12 w-full gap-2">
        {isLoading ? (
          <>
            <LoaderCircle size={18} className="animate-spin" />
            در حال بررسی...
          </>
        ) : (
          <>
            ورود به پنل سرویس
            <ArrowLeft size={18} />
          </>
        )}
      </Button>

      <div className="flex items-start gap-2 rounded-xl bg-zinc-50 p-4 text-sm leading-7 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
        <LockKeyhole size={17} className="mt-1 shrink-0" />
        <p>کد ورود شما اختصاصی است. آن را در اختیار دیگران قرار ندهید.</p>
      </div>
    </form>
  );
}
