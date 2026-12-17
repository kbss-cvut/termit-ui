/**
 * Vocabulary used by the application ontological model.
 */
import en from "../i18n/en";
import { loadLocalizationData } from "./IntlUtil";

export interface IRI {
  namespace?: string;
  fragment: string;
}

export class IRIImpl implements IRI {
  public readonly fragment: string;
  public readonly namespace?: string;

  constructor(fragment: string, namespace?: string) {
    this.fragment = fragment;
    this.namespace = namespace;
  }

  public toString(): string {
    return IRIImpl.toString(this);
  }

  public equals(other?: IRI | null): boolean {
    return (
      other !== undefined &&
      other !== null &&
      this.fragment === other.fragment &&
      this.namespace === other.namespace
    );
  }

  public static create(iri: IRI): IRIImpl {
    return new IRIImpl(iri.fragment, iri.namespace);
  }

  public static toString(iri: IRI): string {
    return (iri.namespace ? iri.namespace : "") + iri.fragment;
  }
}

const _NS_DATA_DESCRIPTION =
  "http://onto.fel.cvut.cz/ontologies/data-description/";
const _NS_TERMIT = "http://onto.fel.cvut.cz/ontologies/application/termit/";
const _NS_RDF = "http://www.w3.org/1999/02/22-rdf-syntax-ns#";
const _NS_RDFS = "http://www.w3.org/2000/01/rdf-schema#";
const _NS_OWL = "http://www.w3.org/2002/07/owl#";
const _NS_SKOS = "http://www.w3.org/2004/02/skos/core#";
const _NS_DC = "http://purl.org/dc/terms/";
const _NS_SH = "http://www.w3.org/ns/shacl#";
const _NS_SIOC = "http://rdfs.org/sioc/ns#";
const _NS_ACTIVITY_STREAMS = "https://www.w3.org/ns/activitystreams#";
const _NS_XSD = "http://www.w3.org/2001/XMLSchema#";

const VocabularyUtils = {
  PREFIX: _NS_DATA_DESCRIPTION,
  VOCABULARY: _NS_SKOS + "ConceptScheme",
  HAS_DOCUMENT_VOCABULARY: _NS_DATA_DESCRIPTION + "has-document-vocabulary",
  DESCRIBES_DOCUMENT: _NS_DATA_DESCRIPTION + "describes-document",
  TERM: _NS_SKOS + "Concept",
  FILE: _NS_DATA_DESCRIPTION + "file",
  CONTENT: _NS_DATA_DESCRIPTION + "file/content",
  IS_PART_OF_DOCUMENT: _NS_DATA_DESCRIPTION + "is-part-of-document",
  DOCUMENT: _NS_DATA_DESCRIPTION + "document",
  DEFINITION: _NS_SKOS + "definition",
  SKOS_BROADER: _NS_SKOS + "broader",
  SKOS_NARROWER: _NS_SKOS + "narrower",
  SKOS_BROAD_MATCH: _NS_SKOS + "broadMatch",
  SKOS_NARROW_MATCH: _NS_SKOS + "narrowMatch",
  SKOS_PREF_LABEL: _NS_SKOS + "prefLabel",
  SKOS_ALT_LABEL: _NS_SKOS + "altLabel",
  SKOS_HIDDEN_LABEL: _NS_SKOS + "hiddenLabel",
  SKOS_SCOPE_NOTE: _NS_SKOS + "scopeNote",
  SKOS_IN_SCHEME: _NS_SKOS + "inScheme",
  SKOS_EXACT_MATCH: _NS_SKOS + "exactMatch",
  SKOS_RELATED: _NS_SKOS + "related",
  SKOS_RELATED_MATCH: _NS_SKOS + "relatedMatch",
  SKOS_NOTATION: _NS_SKOS + "notation",
  SKOS_EXAMPLE: _NS_SKOS + "example",
  SKOS_MEMBER: _NS_SKOS + "member",
  SKOS_MEMBER_LIST: _NS_SKOS + "memberList",
  SKOS_COLLECTION: _NS_SKOS + "Collection",
  SKOS_ORDERED_COLLECTION: _NS_SKOS + "OrderedCollection",
  IS_OCCURRENCE_OF_TERM: _NS_TERMIT + "is-assignment-of-term",
  IS_DEFINITION_OF_TERM: _NS_TERMIT + "is-term-definition-occurrence",
  HAS_TERM_STATE: _NS_DATA_DESCRIPTION + "has-state-of-term",
  TERM_STATE: _NS_DATA_DESCRIPTION + "state-of-term",
  TERM_STATE_TERMINAL: _NS_TERMIT + "terminal-term-state",
  RESOURCE: _NS_DATA_DESCRIPTION + "resource",
  TERM_ASSIGNMENT: _NS_TERMIT + "term-assignment",
  TERM_OCCURRENCE: _NS_TERMIT + "term-occurrence",
  TERM_DEFINITION_SOURCE: _NS_TERMIT + "term-definition-source",
  TERM_FILE_OCCURRENCE: _NS_TERMIT + "file-term-occurrence",
  IS_TOPIC_OF: _NS_TERMIT + "is-topic-of",
  HAS_MY_LAST_COMMENT: _NS_TERMIT + "has-my-last-comment",
  SUGGESTED_TERM_OCCURRENCE: _NS_TERMIT + "suggested-term-occurrence",
  ASSIGNMENT_TARGET: _NS_TERMIT + "target",
  FILE_OCCURRENCE_TARGET: _NS_TERMIT + "file-occurrence-target",
  DEFINITION_OCCURRENCE_TARGET: _NS_TERMIT + "definition-occurrence-target",
  TEXT_QUOTE_SELECTOR: _NS_TERMIT + "selector-text-quote",
  HAS_DEFINITION_SOURCE: _NS_TERMIT + "has-term-definition-source",
  HAS_FILE: _NS_DATA_DESCRIPTION + "has-file",
  CREATED: _NS_DC + "created",
  SNAPSHOT_CREATED:
    _NS_DATA_DESCRIPTION + "has-date-and-time-of-creation-of-version",
  SNAPSHOT_AUTHOR: _NS_DC + "creator",
  LAST_MODIFIED: _NS_DC + "modified",
  IMPORTS_VOCABULARY: _NS_DATA_DESCRIPTION + "imports-vocabulary",
  HAS_RELATED_VOCABULARY: _NS_TERMIT + "has-related-vocabulary",
  HAS_PASSWORD: _NS_DATA_DESCRIPTION + "has-password",
  NS_TERMIT: _NS_TERMIT,
  USER: _NS_TERMIT + "user",
  USER_ADMIN: _NS_TERMIT + "administrator",
  USER_LOCKED: _NS_TERMIT + "locked-user",
  USER_DISABLED: _NS_TERMIT + "blocked-user",
  USER_ANONYMOUS: _NS_TERMIT + "anonymous",
  USER_RESTRICTED: _NS_TERMIT + "reader",
  USER_EDITOR: _NS_TERMIT + "editor",
  USER_GROUP: _NS_SIOC + "Usergroup",
  USER_ROLE: _NS_TERMIT + "user-role",
  HAS_COUNT: _NS_TERMIT + "has-count",
  PREFIX_RDFS: _NS_RDFS,
  RDF_TYPE: _NS_RDF + "type",
  RDFS_LABEL: _NS_RDFS + "label",
  RDFS_COMMENT: _NS_RDFS + "comment",
  RDFS_RESOURCE: _NS_RDFS + "Resource",
  RDFS_SUB_CLASS_OF: _NS_RDFS + "subClassOf",
  RDFS_SUB_PROPERTY_OF: _NS_RDFS + "subPropertyOf",
  RDFS_DOMAIN: _NS_RDFS + "domain",
  RDFS_RANGE: _NS_RDFS + "range",
  RDF_PROPERTY: _NS_RDF + "Property",
  RDF_STATEMENT: _NS_RDF + "Statement",
  RDF_OBJECT: _NS_RDF + "object",
  RDF_SUBJECT: _NS_RDF + "subject",
  RDF_PREDICATE: _NS_RDF + "predicate",
  RDF_NIL: _NS_RDF + "nil",
  RDF_VALUE: _NS_RDF + "value",
  RDF_LANGUAGE: _NS_RDF + "language",
  RDF_COMPOUND_LITERAL: _NS_RDF + "CompoundLiteral",
  OWL_SYMMETRIC_PROPERTY: _NS_OWL + "SymmetricProperty",
  PREFIX_DC: _NS_DC,
  DC_TITLE: _NS_DC + "title",
  DC_DESCRIPTION: _NS_DC + "description",
  DC_SOURCE: _NS_DC + "source",
  DC_FORMAT: _NS_DC + "format",
  DC_LICENSE: _NS_DC + "license",
  DC_MODIFIED: _NS_DC + "modified",
  DC_LANGUAGE: _NS_DC + "language",
  DC_IDENTIFIER: _NS_DC + "identifier",
  DC_SUBJECT: _NS_DC + "subject",
  DC_RELATION: _NS_DC + "relation",
  DC_TYPE: _NS_DC + "type",
  AS_RELATIONSHIP: _NS_ACTIVITY_STREAMS + "relationship",
  VANN_PREFERRED_NAMESPACE_URI:
    "http://purl.org/vocab/vann/preferredNamespaceUri",
  VANN_PREFERRED_NAMESPACE_PREFIX:
    "http://purl.org/vocab/vann/preferredNamespacePrefix",

  NS_XSD: _NS_XSD,
  XSD_DATETIME: _NS_XSD + "dateTime",
  XSD_DATE: _NS_XSD + "date",
  XSD_INT: _NS_XSD + "int",
  XSD_BOOLEAN: _NS_XSD + "boolean",
  XSD_STRING: _NS_XSD + "string",
  RDF_LANGSTRING: _NS_RDF + "langString",

  SH_RESULT_SEVERITY: _NS_SH + "resultSeverity",
  SH_SOURCE_SHAPE: _NS_SH + "sourceShape",
  SH_RESULT_MESSAGE: _NS_SH + "resultMessage",
  SH_RESULT_PATH: _NS_SH + "resultPath",
  SH_FOCUS_NODE: _NS_SH + "focusNode",
  SH_VIOLATION: _NS_SH + "Violation",
  SH_WARNING: _NS_SH + "Warning",

  NS_SIOC: _NS_SIOC,
  COMMENT: "http://rdfs.org/sioc/types#Comment",

  NS_ACTIVITY_STREAMS: _NS_ACTIVITY_STREAMS,

  PERSIST_EVENT: _NS_DATA_DESCRIPTION + "creation-of-entity",
  UPDATE_EVENT: _NS_DATA_DESCRIPTION + "update-of-entity",
  DELETE_EVENT: _NS_DATA_DESCRIPTION + "deletion-of-entity",
  REPLACEMENT_OF_ENTITY: _NS_DATA_DESCRIPTION + "replacement-of-entity",
  ORDERED_COLLECTION_MEMBERS_UPDATE_EVENT:
    _NS_TERMIT + "update-of-ordered-collection-members",

  TERM_SNAPSHOT: _NS_DATA_DESCRIPTION + "version-of-term",
  VOCABULARY_SNAPSHOT: _NS_DATA_DESCRIPTION + "version-of-vocabulary",
  COLLECTION_SNAPSHOT: _NS_DATA_DESCRIPTION + "version-of-collection",
  IS_SNAPSHOT_OF_TERM: _NS_DATA_DESCRIPTION + "is-version-of-term",
  IS_SNAPSHOT_OF_VOCABULARY: _NS_DATA_DESCRIPTION + "is-version-of-vocabulary",
  IS_SNAPSHOT_OF_COLLECTION: _NS_DATA_DESCRIPTION + "is-version-of-collection",

  ACCESS_CONTROL_LIST: _NS_TERMIT + "access-control-list",
  HAS_ACCESS_CONTROL_RECORD: _NS_TERMIT + "has-access-control-record",
  HAS_ACCESS_LEVEL: _NS_TERMIT + "has-access-level",
  HAS_ACCESS_LEVEL_HOLDER: _NS_TERMIT + "has-access-level-holder",
  USER_ACCESS_RECORD: _NS_TERMIT + "user-access-control-record",
  USERGROUP_ACCESS_RECORD: _NS_TERMIT + "user-group-access-control-record",
  USERROLE_ACCESS_RECORD: _NS_TERMIT + "user-role-access-control-record",

  IS_READ_ONLY: _NS_TERMIT + "read-only",
  IS_FORBIDDEN: _NS_TERMIT + "forbidden",

  REVERSIBLE_CHANGE: _NS_TERMIT + "reversible-change",
  HAS_CUSTOM_ATTRIBUTE: _NS_TERMIT + "has-custom-attribute",

  getFragment(iri: string): string {
    return this.create(iri).fragment;
  },

  create(iri: string): IRIImpl {
    const hashFragment = iri.indexOf("#");
    const slashFragment = iri.lastIndexOf("/");
    const fragment =
      hashFragment < 0 || hashFragment < slashFragment
        ? slashFragment
        : hashFragment;
    return new IRIImpl(
      iri.substring(fragment + 1),
      iri.substring(0, fragment + 1)
    );
  },
};

/**
 * Resolves a shortened version of the specified vocabulary IRI useful for display as vocabulary badge.
 * @param iri Vocabulary IRI
 */
export function getShortVocabularyLabel(iri: string): string {
  // Try matching pattern for SGoV-based vocabularies
  let result = getVocabularyShortSGoVLabel(iri);
  if (result) {
    return result;
  }
  // Just the part after the last /
  const lastIriPart = iri.substring(iri.lastIndexOf("/") + 1);
  // Trim duplicate non-alphanumeric characters
  const removedDuplicates = lastIriPart.replace(/([^a-zA-Z0-9])\1{2,}/g, "$1");
  // Remove slovnik/vocabulary and everything before it (typically test-vocabulary-...)
  const vocTypeEn = en.messages["type.vocabulary"].toLowerCase();
  const vocTypeCs =
    loadLocalizationData("cs").messages["type.vocabulary"].toLowerCase();
  let removedTypeLabel = "";
  if (removedDuplicates.indexOf(vocTypeEn) !== -1) {
    removedTypeLabel = removedDuplicates.substring(
      removedDuplicates.indexOf(vocTypeEn) + vocTypeEn.length + 1
    );
  } else if (removedDuplicates.indexOf(vocTypeCs) !== -1) {
    removedTypeLabel = removedDuplicates.substring(
      removedDuplicates.indexOf(vocTypeCs) + vocTypeCs.length + 1
    );
  }
  if (removedTypeLabel.length === 0) {
    return removedDuplicates;
  }
  if (removedTypeLabel.length <= VOCABULARY_SHORT_LABEL_MAX_LENGTH) {
    return removedTypeLabel;
  }
  let split: string[] = removedTypeLabel.split(
    VOCABULARY_SHORT_LABEL_SEPARATOR
  );
  split = split.map((s: string) => (s.length > 2 ? s.substring(0, 2) : s));
  result = split.join(VOCABULARY_SHORT_LABEL_SEPARATOR);
  return result;
}

// SGoV-based vocabulary short label resolution - taken from https://github.com/datagov-cz/assembly-line-shared/
function getVocabularyShortSGoVLabel(vocabularyIri: string) {
  const vocabularies = sgovVocabularyTypes
    .map((v) => {
      const match = vocabularyIri.match(v.regex);
      return !match
        ? null
        : match.length == 1
        ? v.shortName
        : v.shortName.replace("{id}", match[1]);
    })
    .filter((v) => v);
  return !vocabularies || vocabularies.length > 1 ? null : vocabularies[0];
}

export function resolveVocabularyFragment(vocabularyIri?: string): string {
  if (!vocabularyIri) {
    return "";
  }
  try {
    return VocabularyUtils.create(vocabularyIri).fragment;
  } catch {
    return vocabularyIri;
  }
}

const sgovVocabularyTypes = [
  {
    regex: "^https://slovník.gov.cz/datový/([ěščřžýáíéóúůďťňa-z0-9-.]+)$",
    shortName: "D-SGoV-{id}",
  },
  {
    regex: "^https://slovník.gov.cz/agendový/([a-z0-9-]+)$",
    shortName: "A-SGoV-{id}",
  },
  {
    regex: "^https://slovník.gov.cz/legislativní/sbírka/([0-9]+/[0-9]+)$",
    shortName: "L-SGoV-{id}",
  },
  {
    regex: "^https://slovník.gov.cz/generický/([ěščřžýáíéóúůďťňa-z0-9-.]+$)",
    shortName: "G-SGoV-{id}",
  },
  {
    regex: "^https://slovník.gov.cz/veřejný-sektor",
    shortName: "V-SGoV",
  },
  {
    regex: "^https://slovník.gov.cz/základní",
    shortName: "Z-SGoV",
  },
];

const VOCABULARY_SHORT_LABEL_MAX_LENGTH = 15;
const VOCABULARY_SHORT_LABEL_SEPARATOR = "-";

export default VocabularyUtils;
