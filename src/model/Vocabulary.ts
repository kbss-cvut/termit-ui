import OntologicalVocabulary from "../util/VocabularyUtils";
import VocabularyUtils from "../util/VocabularyUtils";
import Asset, { ASSET_CONTEXT, AssetData, Editable } from "./Asset";
import Document, {
  CONTEXT as DOCUMENT_CONTEXT,
  DocumentData,
} from "./Document";
import { CONTEXT as USER_CONTEXT, UserData } from "./User";
import WithUnmappedProperties, {
  firstPropertyValue,
  HasUnmappedProperties,
  PropertyValuesType,
  stringifyPropertyValue,
} from "./WithUnmappedProperties";
import Utils from "../util/Utils";
import Constants from "../util/Constants";
import { SupportsSnapshots } from "./Snapshot";
import JsonLdUtils from "../util/JsonLdUtils";
import AccessLevel, { strToAccessLevel } from "./acl/AccessLevel";
import {
  getLanguageByShortCode,
  getLanguages,
  removeTranslation,
} from "../util/IntlUtil";
import {
  context,
  getLocalized,
  langString,
  MultilingualString,
  pluralContext,
} from "./MultilingualString";

// @id and @type are merged from ASSET_CONTEXT
const ctx = {
  label: context(VocabularyUtils.DC_TITLE),
  comment: context(VocabularyUtils.DC_DESCRIPTION),
  document: {
    "@id": VocabularyUtils.DESCRIBES_DOCUMENT,
    "@context": DOCUMENT_CONTEXT,
  },
  importedVocabularies: VocabularyUtils.IMPORTS_VOCABULARY,
  relatedVocabularies: VocabularyUtils.HAS_RELATED_VOCABULARY,
  accessLevel: JsonLdUtils.idContext(VocabularyUtils.HAS_ACCESS_LEVEL),
  primaryLanguage: VocabularyUtils.DC_LANGUAGE,
  preferredNamespaceUri: VocabularyUtils.VANN_PREFERRED_NAMESPACE_URI,
  preferredNamespacePrefix: VocabularyUtils.VANN_PREFERRED_NAMESPACE_PREFIX,
};

export const CONTEXT = Object.assign({}, ASSET_CONTEXT, USER_CONTEXT, ctx);

const MAPPED_PROPERTIES = [
  "@context",
  "iri",
  "label",
  "comment",
  "document",
  "types",
  "importedVocabularies",
  "relatedVocabularies",
  "allImportedVocabularies",
  "termCount",
  "accessLevel",
  "primaryLanguage",
  "preferredNamespaceUri",
  "preferredNamespacePrefix",
];

export const VOCABULARY_MULTILINGUAL_ATTRIBUTES = ["label", "comment"];

export interface VocabularyData extends AssetData {
  label: MultilingualString;
  comment?: MultilingualString;
  document?: DocumentData;
  importedVocabularies?: AssetData[];
  relatedVocabularies?: AssetData[];
  accessLevel?: AccessLevel;
  /**
   * Short locale code defined by iso-639-1
   * @see import("../util/IntlUtil").getLanguageOptions()
   */
  primaryLanguage?: string;
  preferredNamespacePrefix?: string;
  preferredNamespaceUri?: string;
}

export default class Vocabulary
  extends Asset
  implements Editable, VocabularyData, SupportsSnapshots, HasUnmappedProperties
{
  public label: MultilingualString;
  public comment?: MultilingualString;
  public document?: Document;
  public importedVocabularies?: AssetData[];
  public relatedVocabularies?: AssetData[];
  public allImportedVocabularies?: string[];
  public accessLevel?: AccessLevel;
  public primaryLanguage?: string;
  public preferredNamespacePrefix?: string;
  public preferredNamespaceUri?: string;

  public termCount?: number;

  constructor(data: VocabularyData) {
    super(data);
    Object.assign(this, data);
    this.label = data.label;
    this.types = Utils.sanitizeArray(data.types);
    if (this.types.indexOf(OntologicalVocabulary.VOCABULARY) === -1) {
      this.types.push(OntologicalVocabulary.VOCABULARY);
    }
    if (data.document) {
      this.document = new Document(data.document);
    }
    this.accessLevel = data.accessLevel
      ? strToAccessLevel(data.accessLevel)
      : undefined;
    this.primaryLanguage = data.primaryLanguage;
    this.preferredNamespacePrefix = data.preferredNamespacePrefix;
    this.preferredNamespaceUri = data.preferredNamespaceUri;
  }

  getLabel(lang?: string): string {
    return getLocalized(this.label, lang);
  }

  public toJsonLd(multilingualCustomAttributes: string[] = []): VocabularyData {
    const result = Object.assign({}, this, {
      "@context": CONTEXT,
    }) as VocabularyData & Record<string, any>;
    delete (result as any).allImportedVocabularies;
    delete (result as any).termCount;
    delete (result as any).accessLevel;
    if (result.document) {
      result.document = this.document?.toJsonLd();
    }
    Object.keys(result)
      .filter((att) => multilingualCustomAttributes.includes(att))
      .forEach((prop) => {
        result["@context"][prop] = pluralContext(prop);
        result[prop] = Utils.unwrapArray(result[prop]);
      });
    return result;
  }

  public isSnapshot(): boolean {
    return this.hasType(VocabularyUtils.VOCABULARY_SNAPSHOT);
  }

  public snapshotOf(): string | undefined {
    return this.unmappedProperties.has(
      VocabularyUtils.IS_SNAPSHOT_OF_VOCABULARY
    )
      ? stringifyPropertyValue(
          firstPropertyValue(
            this.unmappedProperties.get(
              VocabularyUtils.IS_SNAPSHOT_OF_VOCABULARY
            )
          )!
        )
      : undefined;
  }

  public snapshotCreated(): string | undefined {
    return this.unmappedProperties.has(VocabularyUtils.SNAPSHOT_CREATED)
      ? stringifyPropertyValue(
          firstPropertyValue(
            this.unmappedProperties.get(VocabularyUtils.SNAPSHOT_CREATED)
          )!
        )
      : undefined;
  }

  public snapshotAuthor(): UserData | undefined {
    const authorValues = this.unmappedProperties.get(
      VocabularyUtils.SNAPSHOT_AUTHOR
    );
    const authorValue = firstPropertyValue(authorValues);
    if (!authorValue) {
      return undefined;
    }
    return typeof authorValue === "object" && authorValue !== null
      ? (authorValue as UserData)
      : undefined;
  }

  public isEditable(): boolean {
    return !this.isSnapshot() && !this.hasType(VocabularyUtils.IS_READ_ONLY);
  }

  public get unmappedProperties(): Map<string, PropertyValuesType> {
    return WithUnmappedProperties.getUnmappedProperties(
      this,
      MAPPED_PROPERTIES
    );
  }

  public set unmappedProperties(properties: Map<string, PropertyValuesType>) {
    WithUnmappedProperties.setUnmappedProperties(
      this,
      properties,
      MAPPED_PROPERTIES
    );
  }

  public static removeTranslation(
    data: VocabularyData,
    lang: string,
    multilingualCustomAttributes?: string[]
  ) {
    const atts = Utils.sanitizeArray(multilingualCustomAttributes).concat(
      VOCABULARY_MULTILINGUAL_ATTRIBUTES
    );
    removeTranslation(atts, data, lang);
  }

  public static getLanguages(
    vocabulary?: VocabularyData | null,
    multilingualCustomAttributes?: string[]
  ): string[] {
    const atts = Utils.sanitizeArray(multilingualCustomAttributes).concat(
      VOCABULARY_MULTILINGUAL_ATTRIBUTES
    );
    return getLanguages(atts, vocabulary);
  }
}

export const EMPTY_VOCABULARY = new Vocabulary({
  iri: Constants.EMPTY_ASSET_IRI,
  label: langString(""),
  primaryLanguage: getLanguageByShortCode(Constants.DEFAULT_LANGUAGE)?.code,
});
