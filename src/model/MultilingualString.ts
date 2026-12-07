import Constants from "../util/Constants";
import Utils from "../util/Utils";
import { getShortLocale, normalizeLanguageTag } from "../util/IntlUtil";
import { HasUnmappedProperties } from "./WithUnmappedProperties";
import { CustomAttribute } from "./RdfsResource";
import { selectMultilingualCustomAttributeIris } from "../store/StateSelectors";

export function context(propertyIri: string) {
  return {
    "@id": propertyIri,
    "@container": "@language",
  };
}

export function pluralContext(propertyIri: string) {
  return {
    "@id": propertyIri,
    "@container": ["@language", "@set"],
  };
}

export interface MultilingualString {
  [key: string]: string;
}

export interface PluralMultilingualString {
  [key: string]: string[];
}

/**
 * Indicates a string without language tag.
 */
export const NO_LANG = "@none";

/**
 * Creates a MultilingualString instance from the specifies string and language.
 * @param str String to use as value
 * @param lang Language (optional), defaults to Constants.DEFAULT_LANGUAGE
 */
export function langString(
  str: string,
  lang: string = Constants.DEFAULT_LANGUAGE
): MultilingualString {
  const result: MultilingualString = {};
  result[lang] = str;
  return result;
}

/**
 * Creates a PluralMultilingualString instance from the specifies string(s) and language.
 * @param str String or string array to use as value (will always be transformed to an array)
 * @param lang Language (optional), defaults to Constants.DEFAULT_LANGUAGE
 */
export function pluralLangString(
  str: string | string[],
  lang: string = Constants.DEFAULT_LANGUAGE
): PluralMultilingualString {
  const result: PluralMultilingualString = {};
  result[lang] = Utils.sanitizeArray(str);
  return result;
}

/**
 * Gets value in the specified language from the specified string.
 *
 * If such translation is not available, this method attempts to get the value in the configured default language, no
 * language. If all of these fail, the first available translation is returned.
 *
 * If the argument is a regular string, it is immediately returned.
 * @param str String to get localized value from
 * @param lang Target language
 */
export function getLocalized(
  str?: MultilingualString | string,
  lang: string = Constants.DEFAULT_LANGUAGE
) {
  if (typeof str === "string") {
    return str;
  }
  if (!str) {
    return "";
  }
  lang = lang.toLowerCase();
  if (str[lang] !== undefined) {
    return str[lang];
  } else if (str[getShortLocale(lang)] !== undefined) {
    return str[getShortLocale(lang)];
  } else if (str[Constants.DEFAULT_LANGUAGE]) {
    return str[Constants.DEFAULT_LANGUAGE];
  }
  return str[NO_LANG] !== undefined
    ? str[NO_LANG]
    : str[Object.getOwnPropertyNames(str)[0]];
}

/**
 * Gets value in the specified language from the specified plural string.
 *
 * If such translation is not available, this method attempts to get the value with no language (@none). If both of
 * these fail, an empty array is returned.
 *
 * @param str String to get localized value from
 * @param lang Target language
 */
export function getLocalizedPlural(
  str?: PluralMultilingualString,
  lang: string = Constants.DEFAULT_LANGUAGE
) {
  if (!str) {
    return [];
  }
  lang = lang.toLowerCase();
  if (str[lang] !== undefined) {
    return Utils.sanitizeArray(str[lang]);
  }
  return str[NO_LANG] !== undefined ? Utils.sanitizeArray(str[NO_LANG]) : [];
}

/**
 * Gets value in the specified language from the specified string.
 *
 * If such transformation is not available, the provided default value is returned.
 *
 * If the argument is a regular string, it is immediately returned.
 * @param str String to get localized value from
 * @param defaultValue Value to return if translation is not available
 * @param lang Target language
 */
export function getLocalizedOrDefault(
  str?: MultilingualString | string,
  defaultValue: string = "",
  lang: string = Constants.DEFAULT_LANGUAGE
) {
  if (typeof str === "string") {
    return str;
  }
  if (!str) {
    return "";
  }
  lang = lang.toLowerCase();
  return str[lang] !== undefined
    ? str[lang]
    : str[NO_LANG] !== undefined
    ? str[NO_LANG]
    : defaultValue;
}

export function hasNonBlankValue(
  str?: MultilingualString,
  lang: string = Constants.DEFAULT_LANGUAGE
) {
  return !!str && (str[getShortLocale(lang)] || "").trim().length > 0;
}

export function isBlank(str?: MultilingualString) {
  return !str || Object.keys(str).every((lang) => !Utils.notBlank(str[lang]));
}

export function isLanguageBlank(language: string, str?: MultilingualString) {
  return !str || !Utils.notBlank(str[language]);
}

/**
 * Gets values in the specified language from the specified plural string.
 *
 * @param value The plural multilingual string to search in
 * @param language The language to get the value in
 * @returns An array of localized values in the specified language, or an empty
 * array if no such value is available
 */
export function getLocalizedPluralInLanguage(
  value: PluralMultilingualString | undefined,
  language: string
): string[] {
  if (!value) {
    return [];
  }

  const normalizedTarget = normalizeLanguageTag(language);
  if (!normalizedTarget) {
    return [];
  }

  return Object.entries(value)
    .filter(
      ([valueLanguage]) =>
        normalizeLanguageTag(valueLanguage) === normalizedTarget
    )
    .flatMap(([, localizedValues]) => Utils.sanitizeArray(localizedValues))
    .map((localizedValue) => (localizedValue || "").trim())
    .filter((localizedValue) => localizedValue.length > 0);
}

/**
 * Gets value in the specified language from the specified string.
 *
 * @param value The multilingual string to search in
 * @param language The language to get the value in
 * @returns The localized value in the specified language, or an empty string
 * if no such value is available
 */
export function getLocalizedInLanguage(
  value: MultilingualString | undefined,
  language: string
): string {
  if (!value) {
    return "";
  }

  const normalizedTarget = normalizeLanguageTag(language);
  if (!normalizedTarget) {
    return "";
  }

  for (const [valueLanguage, localizedValue] of Object.entries(value)) {
    if (normalizeLanguageTag(valueLanguage) !== normalizedTarget) {
      continue;
    }
    if ((localizedValue || "").trim().length > 0) {
      return localizedValue;
    }
  }

  return "";
}

/**
 * Checks if the specified multilingual string has a non-blank value in the
 * specified language.
 *
 * @param label The multilingual string to check
 * @param language The language to check for
 * @returns True if the multilingual string has a non-blank value in the
 * specified language, false otherwise
 */
export function hasLabelInLanguage(
  label: MultilingualString | undefined,
  language: string
): boolean {
  return getLocalizedInLanguage(label, language).length > 0;
}

/**
 * Compacts multilingual custom attribute values.
 *
 * This has to be done because it may happen that custom attributes are not loaded
 * when compacting the asset (e.g., a Vocabulary) and are retrieved later.
 * @param asset The asset to recompact
 * @param customAttributes All custom attributes
 */
export function recompactMultilingualCustomAttributeValues<
  T extends HasUnmappedProperties
>(asset: T, customAttributes: CustomAttribute[]): T {
  const multilingualCustomAttributes = selectMultilingualCustomAttributeIris({
    customAttributes,
  });
  compactMultilingualCustomAttributeValues(asset, multilingualCustomAttributes);
  return asset;
}

/**
 * Compacts multilingual custom attribute values on the given asset.
 *
 * For each attribute name supplied in `multilingualCustomAttributes`, if the
 * corresponding property on `asset` is an array, the function transforms that
 * array of objects (each expected to contain an `@value` and optional
 * `@language` field) into a `PluralMultilingualString`. The resulting object
 * groups values by language code, using a default language identifier when
 * `@language` is missing. The original array property on the asset is replaced
 * with this compacted representation.
 *
 * The function mutates the provided `asset` in place and does not return a
 * value. If `multilingualCustomAttributes` is empty, the function exits early
 * without making any changes.
 *
 * @param asset - The asset object whose multilingual custom attribute
 *   properties will be compacted. The object must conform to `HasUnmappedProperties`.
 * @param multilingualCustomAttributes - An array of attribute names
 *   that should be processed. Each name refers to a property on `asset` expected
 *   to be an array of multilingual string objects, or a single such object.
 */
export function compactMultilingualCustomAttributeValues<
  T extends HasUnmappedProperties
>(asset: T, multilingualCustomAttributes: string[]) {
  if (multilingualCustomAttributes.length === 0) {
    return;
  }
  multilingualCustomAttributes.forEach((attribute) => {
    const dynamicAsset = asset as Record<string, any>;
    if (dynamicAsset[attribute] != null) {
      dynamicAsset[attribute] = compactTranslations(dynamicAsset[attribute]);
    }
  });
}

export function compactTranslations(
  items: any[] | any
): PluralMultilingualString {
  items = Array.isArray(items)
    ? items
    : items?.["@value"] !== undefined
    ? [items]
    : items;
  if (!items || !Array.isArray(items)) {
    return items;
  }
  return items.reduce((values: PluralMultilingualString, item: any) => {
    if (item?.["@value"] === undefined) {
      return values;
    }
    const language = item["@language"] || NO_LANG;
    values[language] = [...(values[language] || []), item["@value"]];
    return values;
  }, {});
}

export default MultilingualString;
