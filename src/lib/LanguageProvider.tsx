import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Language, getTranslation } from "./translations";
import { apiFetch } from "./api";

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Get from localStorage first
    const stored = localStorage.getItem("language") as Language | null;
    if (stored && ["en", "ru", "uz"].includes(stored)) {
      return stored;
    }
    // Default to English
    return "en";
  });

  useEffect(() => {
    // Persist to localStorage whenever it changes
    localStorage.setItem("language", language);
    
    // Sync to backend profile
    const syncLanguage = async () => {
      try {
        await apiFetch("/users/profile", {
          method: "PATCH",
          body: JSON.stringify({ language }),
        });
      } catch (error) {
        console.error("Failed to sync language to profile:", error);
      }
    };
    
    syncLanguage();
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = useCallback((key: string) => {
    return getTranslation(language, key);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
