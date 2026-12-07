import React from "react";

const LanguageContext = React.createContext({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {}
});

export const LanguageProvider = LanguageContext.Provider;
export default LanguageContext;
