/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "fr" | "ar";


// Context type
interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    dir: "ltr" | "rtl";
}

// Create context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
    children: ReactNode;
    defaultLanguage?: Language;
}
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import ar from "@/messages/ar.json";

const translations = { en, fr, ar };
export const LanguageProvider = ({ children, defaultLanguage = "en" }: LanguageProviderProps) => {
    const [language, setLanguage] = useState<Language>(defaultLanguage);

    // translation function
    const t = (key: string) => {
        const keys = key.split(".");
        let value: any = translations[language];

        for (let k of keys) {
            value = value[k];
            if (!value) return key; // fallback
        }
        return value;
    };

    const dir: "ltr" | "rtl" = language === "ar" ? "rtl" : "ltr";

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
            {children}
        </LanguageContext.Provider>
    );
};

// Custom hook
export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
    return context;
};