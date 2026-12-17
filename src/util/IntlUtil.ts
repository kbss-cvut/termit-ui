import Constants from "./Constants";
import IntlData from "../model/IntlData";
import BrowserStorage from "./BrowserStorage";
import Utils from "./Utils";
import ISO6391 from "iso-639-1";
import TimeAgo from "javascript-time-ago";
import timeagoEn from "javascript-time-ago/locale/en";

import enMessages from "../i18n/en";

TimeAgo.addLocale(timeagoEn);

const messagesMap: Record<string, IntlData> = {
  en: enMessages,
};

// Non-default locales are loaded on demand to keep them out of the
// entry-point bundle
const localeLoaders: Record<string, () => Promise<{ default: IntlData }>> = {
  cs: () => import("../i18n/cs"),
  de: () => import("../i18n/de"),
};

// TimeAgo locale data is loaded together with the corresponding messages
const timeAgoLocaleLoaders: Record<
  string,
  () => Promise<{ default: Parameters<typeof TimeAgo.addLocale>[0] }>
> = {
  cs: () => import("javascript-time-ago/locale/cs"),
  de: () => import("javascript-time-ago/locale/de"),
};

const registeredTimeAgoLocales = new Set(["en"]);

async function ensureTimeAgoLocale(code: string): Promise<void> {
  const loader = timeAgoLocaleLoaders[code];
  if (loader && !registeredTimeAgoLocales.has(code)) {
    registeredTimeAgoLocales.add(code);
    TimeAgo.addLocale((await loader()).default);
  }
}

/**
 * Asynchronously loads localization data (messages and TimeAgo locale) for
 * the specified language code and makes it available to
 * {@link loadLocalizationData}.
 * @param code Short language code, e.g. "cs"
 */
export async function ensureLocaleLoaded(code: string): Promise<IntlData> {
  const tasks: Promise<unknown>[] = [ensureTimeAgoLocale(code)];
  if (!messagesMap[code] && localeLoaders[code]) {
    tasks.push(
      localeLoaders[code]().then((m) => void (messagesMap[code] = m.default))
    );
  }
  await Promise.all(tasks);
  return messagesMap[code] || enMessages;
}

/**
 * Determines the preferred application language (browser storage or
 * navigator), without loading its localization data.
 */
export function resolvePreferredLanguageCode(): string {
  const prefLang = BrowserStorage.get(Constants.STORAGE_LANG_KEY);
  const lang = prefLang ? prefLang : navigator.language;
  const langObj = Object.values(Constants.LANG).find((loc) =>
    loc.isoCode.some((v) => lang.startsWith(v))
  );
  return langObj ? langObj.isoCode[0] : Constants.LANG.EN.isoCode[0];
}

/**
 * Starts loading all non-default locales in the background so that a later
 * language switch does not have to wait for the download.
 */
export function preloadLocales(): void {
  Object.keys(localeLoaders).forEach((code) => {
    void ensureLocaleLoaded(code);
  });
}

export function loadInitialLocalizationData(): IntlData {
  const langObj = Object.values(Constants.LANG).find(
    (loc) => loc.isoCode[0] === resolvePreferredLanguageCode()
  );
  if (langObj) {
    setHtmlLanguage(langObj.locale);
    return loadLocalizationData(langObj.isoCode[0]);
  } else {
    return loadLocalizationData(Constants.LANG.EN.locale);
  }
}

export function loadLocalizationData(code: string): IntlData {
  return messagesMap[code] || enMessages;
}

export function saveLanguagePreference(language: string): void {
  BrowserStorage.set(Constants.STORAGE_LANG_KEY, language);
}

/**
 * Sets the "lang" attribute on the root HTML element.
 * @param language The language to set
 */
export function setHtmlLanguage(language: string): void {
  document.documentElement.lang = language;
}

export function getShortLocale(language: string): string {
  const i = language.indexOf("-");
  if (i > 0) {
    return language.substring(0, language.indexOf("-"));
  } else {
    return language;
  }
}

/**
 * Resolves unique languages in which the specified object has a value.
 *
 * The languages are resolved from the specified attributes.
 * @param multilingualAttributes Attributes to check
 * @param object Object to examine
 */
export function getLanguages(
  multilingualAttributes: string[],
  object?: any | null
) {
  if (!object) {
    return [];
  }
  const languages: Set<string> = new Set();
  multilingualAttributes
    .filter((att) => object[att])
    .forEach((att) => {
      Utils.sanitizeArray(object[att]).forEach((attValue) =>
        Object.getOwnPropertyNames(attValue).forEach((n) => {
          if (n.charAt(0) === "@") {
            if ("@language" === n) {
              languages.add(attValue[n]);
            }
          } else {
            languages.add(n);
          }
        })
      );
    });
  const langArr = Array.from(languages);
  langArr.sort();
  return langArr;
}

/**
 * Resolves unique languages in which the specified object has a value and includes the
 * specified required language in the first place.
 *
 * The languages are resolved from the specified attributes.
 *
 * @param requiredLanguage The required language to include
 * @param multilingualAttributes Attributes to check
 * @param object Object to examine
 */
export function getLanguagesWithRequired(
  requiredLanguage: string,
  multilingualAttributes: string[],
  object?: any | null
) {
  const languages = getLanguages(multilingualAttributes, object);
  languages.unshift(requiredLanguage);
  if (languages.indexOf(requiredLanguage, 1) !== -1) {
    languages.splice(languages.indexOf(requiredLanguage, 1), 1);
  }
  return languages;
}

/**
 * Removes attribute values in the specified language.
 * @param multilingualAttributes Attributes whose values will be affected
 * @param object Object to process
 * @param language Language whose values to remove
 */
export function removeTranslation(
  multilingualAttributes: string[],
  object: any,
  language: string
) {
  multilingualAttributes.forEach((att) => {
    const attributeValue =
      object instanceof Map ? object.get(att) : object[att];
    Utils.sanitizeArray(attributeValue).forEach((multilingual) => {
      delete multilingual[language];
    });
  });
}

/**
 * Type representing language data in an asset language selector.
 */
export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

function prioritizeLanguages(options: Language[], languages: string[]) {
  languages.forEach((lang) => {
    const ind = options.findIndex((v) => v.code === lang);
    const option = options[ind];
    options.splice(ind, 1);
    options.unshift(option);
  });
  return options;
}

const LANGUAGE_OPTIONS = prioritizeLanguages(
  ISO6391.getLanguages(ISO6391.getAllCodes()),
  Object.values(Constants.LANG).map((lang) => getShortLocale(lang.locale))
);

/**
 * Gets a list of all possible languages.
 *
 * The languages are retrieved using the iso-639-1 JS library.
 */
export function getLanguageOptions(): Language[] {
  return LANGUAGE_OPTIONS;
}

/**
 * Gets a language matching its code.
 *
 * The languages are retrieved using the iso-639-1 JS library.
 * @param code The short code to match e.g.: "cs"
 */
export function getLanguageByShortCode(code: string): Language | undefined {
  return LANGUAGE_OPTIONS.find((lang) => lang.code === code);
}

/**
 * Normalizes a language tag by trimming it, converting to lowercase and
 * removing any region subtags.
 *
 * @param language The language tag to normalize
 */
export function normalizeLanguageTag(language: string): string {
  const trimmed = (language || "").trim();
  if (!trimmed || trimmed === "@none") {
    return "";
  }
  return getShortLocale(trimmed).toLowerCase();
}
