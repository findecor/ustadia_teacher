import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/lib/AuthProvider";
import { useLanguage } from "@/lib/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { toast } from "@/components/ui/sonner";
import { Sparkles, ArrowRight, Eye, EyeOff } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Login() {
  const { t } = useLanguage();
  const loginSchema = z.object({
    email: z.string().email(t("validation.email.invalid")),
    password: z.string().min(1, t("validation.password.min")),
  });

  type LoginSchema = z.infer<typeof loginSchema>;
  const form = useForm<LoginSchema>({ resolver: zodResolver(loginSchema) });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  async function onSubmit(values: LoginSchema) {
    setLoading(true);
    try {
      await auth.login(values.email, values.password);
      toast.success(t("toast.loggedIn"), { description: t("toast.loggedIn.desc") });
      navigate("/");
    } catch (err: any) {
      const status = err?.status || 0;
      let errorKey = "error.unknown";
      
      if (status === 400 || status === 401) {
        errorKey = "error.unauthorized";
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
          <CardTitle className="text-2xl">{t("auth.login.title")}</CardTitle>
          <CardDescription>{t("auth.login.description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormItem>
                <FormLabel className="text-xs font-semibold uppercase">{t("form.email")}</FormLabel>
                <FormControl>
                  <Input placeholder="you@example.com" type="email" {...form.register("email")} />
                </FormControl>
                <FormMessage />
              </FormItem>

              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel className="text-xs font-semibold uppercase">{t("form.password")}</FormLabel>
                  <Link to="/auth/forgot-password" className="text-xs text-primary hover:underline">
                    {t("auth.login.forgot")}
                  </Link>
                </div>
                <FormControl>
                  <div className="relative">
                    <Input 
                      placeholder="••••••••" 
                      type={showPassword ? "text" : "password"}
                      {...form.register("password")} 
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>

              <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                {loading ? t("common.signingIn") : (
                  <>
                    {t("auth.login.button")}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">{t("common.or")}</span>
                </div>
              </div>

              <div className="text-sm text-center text-muted-foreground">
                {t("auth.login.register")}{" "}
                <Link className="text-primary font-semibold hover:underline" to="/auth/register">
                  {t("auth.login.register.link")}
                </Link>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
