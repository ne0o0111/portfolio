export function isBilingual(value) {
  return (
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    ("en" in value || "vi" in value)
  );
}

export function pickLang(value, lang) {
  if (isBilingual(value)) {
    return value[lang] != null ? value[lang] : value.en != null ? value.en : value.vi;
  }
  return value;
}

export function localizeDeep(input, lang) {
  if (isBilingual(input)) {
    return pickLang(input, lang);
  }
  if (Array.isArray(input)) {
    return input.map(item => localizeDeep(item, lang));
  }
  if (input && typeof input === "object") {
    const out = {};
    Object.keys(input).forEach(key => {
      out[key] = localizeDeep(input[key], lang);
    });
    return out;
  }
  return input;
}
