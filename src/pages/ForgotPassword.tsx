import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { forgotPassword } from "@/lib/auth";
import { useLanguage } from "@/lib/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { toast } from "@/components/ui/sonner";
import { Sparkles, ArrowRight, Mail, ArrowLeft } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function ForgotPassword() {
  const { t } = useLanguage();
  const forgotPasswordSchema = z.object({
    email: z.string().email(t("validation.email.invalid")),
  });

  type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
  const form = useForm<ForgotPasswordSchema>({ resolver: zodResolver(forgotPasswordSchema) });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function onSubmit(values: ForgotPasswordSchema) {
    setLoading(true);
    try {
      await forgotPassword(values.email);
      toast.success(t("toast.resetSent"), { description: t("toast.resetSent.desc") });
      navigate("/auth/reset-password", { state: { email: values.email } });
    } catch (err: any) {
      const status = err?.status || 0;
      let errorKey = "error.unknown";
      
      if (status === 400) {
        errorKey = "error.validation";
      } else if (status === 404) {
        errorKey = "error.notFound";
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
          <CardTitle className="text-2xl">{t("auth.forgot.title")}</CardTitle>
          <CardDescription>{t("auth.forgot.description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex items-center justify-center p-3 bg-accent/10 rounded-lg mb-4">
                <Mail className="h-8 w-8 text-primary" />
              </div>

              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase">{t("form.email")}</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="you@example.com" 
                    type="email"
                    {...form.register("email")}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>

              <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                {loading ? t("common.sending") : (
                  <>
                    {t("auth.forgot.button")}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>

              <Button type="button" variant="ghost" className="w-full" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("common.back")}
              </Button>

              <div className="text-sm text-center text-muted-foreground">
                {t("auth.forgot.remember")}{" "}
                <Link className="text-primary font-semibold hover:underline" to="/auth/login">
                  {t("auth.forgot.remember.link")}
                </Link>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
