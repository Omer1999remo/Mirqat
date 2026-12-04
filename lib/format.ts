// Gregorian calendar and Western digits in both languages.
export const date = (iso: string, lang: "en" | "ar") =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" })
    .format(new Date(iso));
