import React, { createContext, useContext, useMemo, useState } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("ru");

  const value = useMemo(
    () => ({
      lang,
      toggleLang: () => setLang((prev) => (prev === "ru" ? "uz" : "ru")),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}
