import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { resetPassword } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormItem, FormLabel, FormControl, FormMessage, FormField } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/LanguageProvider";
import { toast } from "@/components/ui/sonner";
import { Sparkles, ArrowRight, Lock, ArrowLeft, Eye, EyeOff } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function ResetPassword() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const resetPasswordSchema = z.object({
    otp: z.string().min(4, t("validation.otp.min")),
    newPassword: z.string()
      .min(8, t("validation.password.min"))
      .regex(/[A-Z]/, t("validation.password.uppercase"))
      .regex(/[a-z]/, t("validation.password.lowercase"))
      .regex(/[0-9]/, t("validation.password.number")),
    confirmPassword: z.string(),
  }).refine((data) => data.newPassword === data.confirmPassword, {
    message: t("validation.passwords.mismatch"),
    path: ["confirmPassword"],
  });

  type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
  const form = useForm<ResetPasswordSchema>({ resolver: zodResolver(resetPasswordSchema) });

  if (!state?.email) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle>{t("auth.reset.invalid")}</CardTitle>
            <CardDescription>{t("auth.reset.invalid.desc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/auth/forgot-password")} className="w-full">
              {t("auth.reset.request")}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  async function onSubmit(values: ResetPasswordSchema) {
    setLoading(true);
    try {
      await resetPassword(state.email, values.otp, values.newPassword);
      toast.success(t("toast.resetSuccess"), { description: t("toast.resetSuccess.desc") });
      navigate("/auth/login");
    } catch (err: any) {
      const status = err?.status || 0;
      let errorKey = "error.unknown";
      
      if (status === 400) {
        errorKey = "error.validation";
      } else if (status === 404) {
        errorKey = "error.notFound";
      } else if (err?.message?.includes("OTP")) {
        errorKey = "error.otp";
      } else if (err?.message?.includes("tempId")) {
        errorKey = "error.tempId";
      }

      toast.error(t(errorKey), { 
        description: err?.message || t(errorKey + ".desc") 
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-10 w-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg">Ustadia</span>
          </div>
          <CardTitle className="text-2xl">{t("auth.reset.title")}</CardTitle>
          <CardDescription>{t("auth.reset.description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex items-center justify-center p-3 bg-accent/10 rounded-lg mb-4">
                <Lock className="h-8 w-8 text-primary" />
              </div>

              <FormField
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold uppercase">{t("form.resetCode")}</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="123456" 
                        type="text"
                        {...field}
                        maxLength={10}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="newPassword"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold uppercase">{t("form.newPassword")}</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input 
                          placeholder="••••••••" 
                          type={showNewPassword ? "text" : "password"}
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showNewPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    {fieldState.isDirty && fieldState.invalid && (
                      <FormMessage />
                    )}
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold uppercase">{t("form.confirmPassword")}</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input 
                          placeholder="••••••••" 
                          type={showConfirmPassword ? "text" : "password"}
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    {fieldState.isDirty && fieldState.invalid && (
                      <FormMessage />
                    )}
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                {loading ? t("common.resetting") : (
                  <>
                    {t("auth.reset.button")}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>

              <Button type="button" variant="ghost" className="w-full" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("common.back")}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
