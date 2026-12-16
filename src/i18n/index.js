import { createI18n } from "vue-i18n";
import en from "./locales/en";
import zh from "./locales/zh";
import viewEn from "view-ui-plus/dist/locale/en-US";
import viewZhTW from "view-ui-plus/dist/locale/zh-TW";

export default createI18n({
  locale: "zh-TW",
  fallbackLocale: "zh-TW",
  messages: {
    en: { ...viewEn, ...en },
    "zh-TW": { ...viewZhTW, ...zh },
  },
});
