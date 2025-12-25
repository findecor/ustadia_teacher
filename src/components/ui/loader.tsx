import React from "react";
import { useLanguage } from "@/lib/LanguageProvider";

export default function FullPageLoader({ messageKey = "common.loading" }: { messageKey?: string }) {
  const { t } = useLanguage();

  return (
    <div role="status" className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-gray-200 border-t-primary animate-spin" />
        <span className="text-sm text-muted-foreground">{t(messageKey)}</span>
      </div>
    </div>
  );
}
