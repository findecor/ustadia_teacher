import { useLanguage } from "@/lib/LanguageProvider";
import { Language, getTranslation } from "@/lib/translations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const languages: { value: Language; label: string }[] = [
    { value: "en", label: getTranslation("en", "common.english") },
    { value: "ru", label: getTranslation("ru", "common.russian") },
    { value: "uz", label: getTranslation("uz", "common.uzbek") },
  ];

  const currentLanguageLabel = languages.find(lang => lang.value === language)?.label || language.toUpperCase();

  return (
    <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
      <SelectTrigger className="w-32">
        <SelectValue placeholder={currentLanguageLabel}>{currentLanguageLabel}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => (
          <SelectItem key={lang.value} value={lang.value}>
            {lang.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
