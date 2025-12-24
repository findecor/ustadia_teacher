import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/lib/AuthProvider";
import { useLanguage } from "@/lib/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormItem, FormLabel, FormControl, FormMessage, FormField } from "@/components/ui/form";
import { toast } from "@/components/ui/sonner";
import { Sparkles, ArrowRight, Mail, ArrowLeft } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Verify() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const verifySchema = z.object({
    tempId: z.string().min(1, t("error.tempId")),
    otp: z.string().min(4, t("validation.otp.min")),
  });

  type VerifySchema = z.infer<typeof verifySchema>;
  
  const form = useForm<VerifySchema>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      tempId: state?.tempId || "",
      otp: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  if (!state?.tempId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle>{t("auth.verify.invalid")}</CardTitle>
            <CardDescription>{t("auth.verify.invalid.desc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/auth/register")} className="w-full">
              {t("auth.verify.register")}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  async function onSubmit(values: VerifySchema) {
    setLoading(true);
    try {
      await auth.verify(values.tempId, values.otp);
      toast.success(t("toast.verified"), { description: t("toast.verified.desc") });
      navigate("/");
    } catch (err: any) {
      const status = err?.status || 0;
      let errorKey = "error.unknown";
      
      if (status === 400) {
        errorKey = "error.validation";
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
          <CardTitle className="text-2xl">{t("auth.verify.title")}</CardTitle>
          <CardDescription>{t("auth.verify.description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex items-center justify-center p-3 bg-accent/10 rounded-lg mb-4">
                <Mail className="h-8 w-8 text-primary" />
              </div>

              <FormField
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold uppercase">{t("form.otp")}</FormLabel>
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

              <Button type="submit" className="w-full h-11 text-base" disabled={loading}>
                {loading ? t("common.verifying") : (
                  <>
                    {t("auth.verify.button")}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>

              <Button type="button" variant="ghost" className="w-full" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("common.back")}
              </Button>

              <div className="text-sm text-center text-muted-foreground">
                {t("auth.verify.didnt.receive")}{" "}
                <button 
                  type="button"
                  className="text-primary font-semibold hover:underline"
                  onClick={() => toast(t("auth.verify.resend.desc"))}
                >
                  {t("auth.verify.resend")}
                </button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
