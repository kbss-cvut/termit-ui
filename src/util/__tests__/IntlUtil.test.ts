import {
  ensureLocaleLoaded,
  getLanguages,
  loadInitialLocalizationData,
  loadLocalizationData,
  removeTranslation,
  saveLanguagePreference,
} from "../IntlUtil";
import Constants from "../Constants";
import BrowserStorage from "../BrowserStorage";
import Generator from "../../__tests__/environment/Generator";
import { TERM_MULTILINGUAL_ATTRIBUTES } from "../../model/Term";
import { VOCABULARY_MULTILINGUAL_ATTRIBUTES } from "../../model/Vocabulary";
import type { Mock } from "vitest";
import VocabularyUtils from "../VocabularyUtils";
import { pluralLangString } from "../../model/MultilingualString";

vi.mock("../BrowserStorage");

describe("IntlUtil", () => {
  beforeAll(async () => {
    // Non-default locales are lazy-loaded; make them available synchronously
    await Promise.all([ensureLocaleLoaded("cs"), ensureLocaleLoaded("de")]);
  });

  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("loads Czech localization data for Czech language", () => {
    const result = loadLocalizationData(Constants.LANG.CS.isoCode[0]);
    expect(result.locale).toEqual(Constants.LANG.CS.locale);
  });

  it("loads English localization data for English language", () => {
    const result = loadLocalizationData(Constants.LANG.EN.isoCode[0]);
    expect(result.locale).toEqual(Constants.LANG.EN.locale);
  });

  it("loads localization data based on language preference stored in browser storage", () => {
    (BrowserStorage.get as Mock).mockReturnValue(Constants.LANG.CS.locale);
    const result = loadInitialLocalizationData();
    expect(result.locale).toEqual(Constants.LANG.CS.locale);
  });

  it("stores language preference in browser storage", () => {
    saveLanguagePreference(Constants.LANG.CS.locale);
    expect(BrowserStorage.set).toHaveBeenCalledWith(
      Constants.STORAGE_LANG_KEY,
      Constants.LANG.CS.locale
    );
  });

  describe("getLanguages", () => {
    it("resolves unique languages from a Term instance", () => {
      const term = Generator.generateTerm();
      term.label.cs = "Český název";
      term.label.de = "Deutscher name";
      const result = getLanguages(TERM_MULTILINGUAL_ATTRIBUTES, term);
      expect(result).toEqual(["cs", "de", "en"]);
    });

    it("resolves unique languages from a Vocabulary instance", () => {
      const voc = Generator.generateVocabulary();
      voc.label.cs = "Český název";
      voc.label.de = "Deutscher name";
      voc.comment = {
        en: "English description",
        cs: "Anglický popis",
      };
      const result = getLanguages(VOCABULARY_MULTILINGUAL_ATTRIBUTES, voc);
      expect(result).toEqual(["cs", "de", "en"]);
    });

    it("resolves unique languages from plural attribute", () => {
      const term = Generator.generateTerm();
      term.label.cs = "Český název";
      term.altLabels = {
        en: ["Alt one", "Alt two"],
        cs: ["Alt jedna", "Alt dvě"],
        de: ["Alt eins", "Alt zwei"],
        es: ["Alt un", "Alt dos"],
      };
      const result = getLanguages(TERM_MULTILINGUAL_ATTRIBUTES, term);
      expect(result).toEqual(["cs", "de", "en", "es"]);
    });

    it("resolves languages from compacted multilingual string without context", () => {
      const voc = Generator.generateVocabulary();
      const prop = VocabularyUtils.PREFIX_DC + "abstract";
      voc[prop] = [
        { "@language": "cs", "@value": "Hodnota" },
        { "@language": "de", "@value": "Wert" },
      ];
      const result = getLanguages(
        [...VOCABULARY_MULTILINGUAL_ATTRIBUTES, prop],
        voc
      );
      expect(result).toContain("cs");
      expect(result).toContain("de");
      expect(result).not.toContain("@value");
    });
  });

  describe("removeTranslation", () => {
    it("removes values in specified language from Term", () => {
      const term = Generator.generateTerm();
      term.label.cs = "Český název";
      term.definition = {
        cs: "Definice pojmu v češtině",
        en: "Term definition in English",
      };
      term.altLabels = {
        cs: ["Alternativní název"],
        en: ["Synonym"],
      };

      removeTranslation(TERM_MULTILINGUAL_ATTRIBUTES, term, "en");
      TERM_MULTILINGUAL_ATTRIBUTES.filter(
        (att) => term[att] !== undefined
      ).forEach((att) => expect(term[att]["en"]).not.toBeDefined());
    });

    it("removes values in specified language from Vocabulary", () => {
      const voc = Generator.generateVocabulary();
      voc.label.cs = "Český název";
      voc.comment = {
        en: "English description",
        cs: "Anglický popis",
      };

      removeTranslation(VOCABULARY_MULTILINGUAL_ATTRIBUTES, voc, "cs");
      VOCABULARY_MULTILINGUAL_ATTRIBUTES.filter(
        (att) => voc[att] !== undefined
      ).forEach((att) => expect(voc[att]["cs"]).not.toBeDefined());
    });

    it("removes values in specified language from plural attribute", () => {
      const cs = Object.freeze(["první", "druhý"]);
      const de = Object.freeze(["erste"]);
      const en = Object.freeze(["first", "second"]);
      const object = {
        attribute: pluralLangString([...en], "en"),
      };
      object.attribute["cs"] = [...cs];
      object.attribute["de"] = [...de];

      expect(object.attribute["en"]).toEqual(en);

      removeTranslation(["attribute"], object, "en");

      expect(object.attribute["en"]).toBeNullable();
      expect(object.attribute["cs"]).toEqual(cs);
      expect(object.attribute["de"]).toEqual(de);
    });

    it("removes values in specified language from Map of attributes", () => {
      const map = new Map();
      const value = Object.freeze({ cs: "hodnota", en: "value" });
      map.set("attribute1", { ...value });
      map.set("attribute2", { ...value });

      removeTranslation(["attribute1"], map, "en");

      expect(map.get("attribute2")).toEqual(value);
      expect(map.get("attribute1")).toEqual({ cs: "hodnota" });
    });
  });
});
