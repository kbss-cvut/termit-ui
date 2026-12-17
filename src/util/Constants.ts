import Routes from "./Routes";

/**
 * Aggregated object of process.env and window.__config__ to allow dynamic configuration
 */
const ENV = {
  ...Object.keys(import.meta.env).reduce<Record<string, string>>((acc, key) => {
    const strippedKey = key.replace("VITE_", "");
    acc[strippedKey] = import.meta.env[key]!;
    return acc;
  }, {}),
  ...(window as any).__config__,
};

/**
 * Helper to make sure that all envs are defined properly
 * @param name env variable name (without the VITE prefix)
 * @param defaultValue Default variable name
 */
export function getEnv(name: string, defaultValue?: string): string {
  const value = ENV[name] || defaultValue;
  if (value !== undefined) {
    return value;
  }
  throw new Error(`Missing environment variable: ${name}`);
}

const API_PREFIX = "/rest";
const DEFAULT_LANGUAGE = "en";

export type Language = {
  locale: string;
  label: string;
  flag: string;
  isoCode: string[];
};

const constants = {
  // Will be replaced with actual server url during build
  SERVER_URL: getEnv("SERVER_URL"),
  // Prefix of the server REST API
  API_PREFIX,
  PUBLIC_API_PREFIX: `${API_PREFIX}/public`,
  WEBSOCKET_URL: "",
  APP_NAME: "TermIt",
  // Will be replaced with actual version during build
  VERSION: getEnv("VERSION"),
  // Will be replaced with actual deployment name during build
  DEPLOYMENT_NAME: getEnv("DEPLOYMENT_NAME", ""),
  HOME_ROUTE: Routes.dashboard,
  LANG: {
    CS: {
      locale: "cs-CZ",
      label: "Čestina",
      flag: "flags/cz.svg",
      isoCode: ["cs", "sk"],
    } as Language,
    DE: {
      locale: "de-DE",
      label: "Deutsch",
      flag: "flags/de.svg",
      isoCode: ["de"],
    } as Language,
    EN: {
      locale: DEFAULT_LANGUAGE,
      label: "English",
      flag: "flags/gb.svg",
      isoCode: ["en"],
    } as Language,
  },
  DEFAULT_LANGUAGE,
  // Error origin caused by the inability to connect to the backend server
  CONNECTION_ERROR: "CONNECTION_ERROR",
  JSON_MIME_TYPE: "application/json",
  JSON_LD_MIME_TYPE: "application/ld+json",
  TEXT_MIME_TYPE: "text/plain",
  HTML_MIME_TYPE: "text/html",
  CSV_MIME_TYPE: "text/csv",
  TTL_MIME_TYPE: "text/turtle",
  RDF_XML_MIME_TYPE: "application/rdf+xml",
  EXCEL_MIME_TYPE:
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  X_WWW_FORM_URLENCODED: "application/x-www-form-urlencoded;charset=UTF-8",
  MULTIPART_FORM_DATA: "multipart/form-data",
  // HTTP response status 401 Unauthorized
  STATUS_UNAUTHORIZED: 401,
  STATUS_FORBIDDEN: 403,
  // HTTP response status 409 Conflict
  STATUS_CONFLICT: 409,
  // Axios uses lower case for header names
  Headers: {
    ACCEPT: "accept",
    AUTHORIZATION: "authorization",
    CONTENT_DISPOSITION: "content-disposition",
    CONTENT_TYPE: "content-type",
    IF_MODIFIED_SINCE: "if-modified-since",
    LAST_MODIFIED: "last-modified",
    LOCATION: "location",
    X_TOTAL_COUNT: "x-total-count",
  },
  STORAGE_JWT_KEY: "",
  STORAGE_LANG_KEY: "",
  STORAGE_TERMS_FLAT_LIST_KEY: "",
  STORAGE_TERMS_TABLE_COLUMNS_KEY: "",
  STORAGE_TABLE_PAGE_SIZE_KEY: "",
  STORAGE_ANNOTATOR_LEGEND_OPEN_KEY: "",
  // How many messages should be displayed at one moment
  MESSAGE_DISPLAY_COUNT: 5,
  // For how long should a message be displayed
  MESSAGE_DISPLAY_TIMEOUT: 5000,
  MARKDOWN_EDITOR_HEIGHT: "200px",

  // For how long debounce should wait when used with input field [milliseconds]
  INPUT_DEBOUNCE_WAIT_TIME: 250,

  // News
  NEWS_MD_URL: {
    cs: window.location.origin + window.location.pathname + "NEWS.cs.md",
    en: window.location.origin + window.location.pathname + "NEWS.en.md",
    de: window.location.origin + window.location.pathname + "NEWS.de.md",
  } as Record<string, string>,

  // Wallpaper: ~60% color saturation + some blur (~4px radius) + JPEG compression to <150KB.
  // LAYOUT_WALLPAPER: null,
  // LAYOUT_WALLPAPER: "/background/Magnetic_Termite_Mounds.small-blur.jpg",
  // LAYOUT_WALLPAPER_POSITION: "center center", // CSS background-position property
  LAYOUT_WALLPAPER:
    "background/people-on-the-bridge-with-cityscape-in-prague-czech-republic.small-blur.jpg",

  // Navbar background when LAYOUT_WALLPAPER is in use
  LAYOUT_WALLPAPER_NAVBAR_BACKGROUND_IS_LIGHT: false,
  LAYOUT_WALLPAPER_NAVBAR_BACKGROUND: "rgba(0,0,0,0.2)",

  EMPTY_ASSET_IRI: "http://empty",
  LAST_COMMENTED_ASSET_LIMIT: 5,
  ANNOTATOR_TUTORIAL: {} as Record<string, string>,
  TIMESTAMP_PARAM_FORMAT: "yyyyMMdd'T'HHmmss'Z'",
  // Use a timestamp old enough to pre-date all deployments of TermIt to use as original file requested timestamp
  ORIGINAL_FILE_TIMESTAMP: "20000101'T'000000'Z'",
  FTS_SNIPPET_TEXT_SIZE: 250,
  // Search debounce delay in milliseconds
  SEARCH_DEBOUNCE_DELAY: 400,

  // Size of page fetched from server
  DEFAULT_TREE_SELECT_FETCH_SIZE: 100,
  MAX_PAGE_SIZE: 0x7fffffff, // This corresponds to Java Integer.MAX_VALUE
  // size of the page for change records in vocabulary activity tab
  VOCABULARY_CONTENT_HISTORY_LIMIT: 15,

  WEBSOCKET_ENDPOINT: {
    VOCABULARIES_VALIDATION: "/vocabularies/validation",
    VOCABULARIES_TEXT_ANALYSIS_FINISHED_TERM_DEFINITION:
      "/vocabularies/text_analysis/finished/term-definition",
    VOCABULARIES_TEXT_ANALYSIS_FINISHED_FILE:
      "/vocabularies/text_analysis/finished/file",
    LONG_RUNNING_TASKS_UPDATE: "/long-running-tasks/update",
    VOCABULARIES_TEXT_ANALYSIS_FAILED: "/vocabularies/text_analysis/failed",
    /** Used for announcing resource identifier migration */
    IDENTIFIER_MIGRATION_COMPLETED: "/migration/identifier",
  },
  // Number of milliseconds after which a websocket request should be retried
  WEBSOCKET_REQUEST_TIMEOUT: 60 * 1000 /* 1 minute */,
};

constants.ANNOTATOR_TUTORIAL[constants.LANG.CS.locale] =
  "https://kbss-cvut.github.io/termit-web/cs/tutorial#anotace-dokumentů";
constants.ANNOTATOR_TUTORIAL[constants.LANG.EN.locale] =
  "https://kbss-cvut.github.io/termit-web/tutorial#annotate-documents";

const deployment =
  constants.DEPLOYMENT_NAME.length > 0 ? constants.DEPLOYMENT_NAME + "-" : "";
constants.STORAGE_JWT_KEY = `${constants.APP_NAME}-${deployment}${constants.Headers.AUTHORIZATION}`;
constants.STORAGE_LANG_KEY = `${constants.APP_NAME}-${deployment}LANG`;
constants.STORAGE_TERMS_FLAT_LIST_KEY = `${constants.APP_NAME}-${deployment}TERMS_FLAT_LIST`;
constants.STORAGE_TERMS_TABLE_COLUMNS_KEY = `${constants.APP_NAME}-${deployment}TERMS_TABLE_COLUMNS`;
constants.STORAGE_TABLE_PAGE_SIZE_KEY = `${constants.APP_NAME}-${deployment}TABLE_PAGE_SIZE`;
constants.STORAGE_ANNOTATOR_LEGEND_OPEN_KEY = `${constants.APP_NAME}-${deployment}ANNOTATOR_LEGEND_OPEN`;

constants.WEBSOCKET_URL = `${constants.SERVER_URL.replace(/^http/, "ws")}/ws`;

export default constants;
