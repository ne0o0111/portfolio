import {useCallback, useContext} from "react";
import LanguageContext from "../i18n/LanguageContext";
import {getTranslation} from "../i18n/translations";
import {localizeDeep, pickLang} from "../i18n/localize";

export default function useTranslation() {
  const {lang, setLang, toggleLang} = useContext(LanguageContext);

  const t = useCallback(
    path => getTranslation(lang, path),
    [lang]
  );

  const L = useCallback(value => pickLang(value, lang), [lang]);

  const localize = useCallback(value => localizeDeep(value, lang), [lang]);

  return {lang, setLang, toggleLang, t, L, localize};
}
