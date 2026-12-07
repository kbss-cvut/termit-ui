import * as SyncActions from "./SyncActions";
import {
  asyncActionFailure,
  asyncActionRequest,
  asyncActionSuccess,
  asyncActionSuccessWithPayload,
  publishMessage,
  publishNotification,
} from "./SyncActions";
import Ajax, {
  accept,
  content,
  contentType,
  param,
  params,
} from "../util/Ajax";
import { GetStoreState, TermFetchParams, ThunkDispatch } from "../util/Types";
import Routing from "../util/Routing";
import Constants from "../util/Constants";
import Vocabulary, {
  CONTEXT as VOCABULARY_CONTEXT,
  VocabularyData,
} from "../model/Vocabulary";
import Routes, { Route } from "../util/Routes";
import { ErrorData } from "../model/ErrorInfo";
import { AxiosResponse } from "axios";
import Message from "../model/Message";
import MessageType from "../model/MessageType";
import Term, {
  CONTEXT as TERM_CONTEXT,
  TermData,
  TermInfo,
} from "../model/Term";
import VocabularyUtils, { IRI, IRIImpl } from "../util/VocabularyUtils";
import ActionType, {
  PendingAsyncAction,
  RemoveAssetAction,
  UpdateAssetAction,
} from "./ActionType";
import Resource, { ResourceData } from "../model/Resource";
import RdfsResource, {
  CONTEXT as RDFS_RESOURCE_CONTEXT,
  RdfsResourceData,
} from "../model/RdfsResource";
import TermItState from "../model/TermItState";
import Utils from "../util/Utils";
import { CONTEXT as DOCUMENT_CONTEXT } from "../model/Document";
import {
  Configuration,
  CONTEXT as CONFIGURATION_CONTEXT,
} from "../model/Configuration";
import TermItFile from "../model/File";
import Asset from "../model/Asset";
import AssetFactory from "../util/AssetFactory";
import JsonLdUtils from "../util/JsonLdUtils";
import { Action } from "redux";
import {
  CONTEXT as TEXT_ANALYSIS_RECORD_CONTEXT,
  TextAnalysisRecord,
  TextAnalysisRecordData,
} from "../model/TextAnalysisRecord";
import ChangeRecord, {
  ChangeRecordData,
  CONTEXT as CHANGE_RECORD_CONTEXT,
} from "../model/changetracking/ChangeRecord";
import NotificationType from "../model/NotificationType";
import UserRole, { UserRoleData } from "../model/UserRole";
import { loadTermCount } from "./AsyncVocabularyActions";
import { getApiPrefix } from "./ActionUtils";
import { getShortLocale } from "../util/IntlUtil";
import {
  getChangeTypeUri,
  VocabularyContentChangeFilterData,
} from "../model/filter/VocabularyContentChangeFilterData";
import ResourceSaveReason from "../component/annotator/ResourceSaveReason";
import { TermRemovalOptions } from "../model/TermRemovalOptions";
import { selectMultilingualCustomAttributeIris } from "../store/StateSelectors";
import {
  IriMigrationPair,
  IriMigrationType,
  MigrationParams,
} from "../model/IriMigrationType";
import { SkosCollection } from "../model/Collection";

/*
 * Asynchronous actions involve requests to the backend server REST API. As per recommendations in the Redux docs, this consists
 * of several synchronous sub-actions which inform the application of initiation of the request and its result.
 *
 * Some conventions (they are also described in README.md):
 * API guidelines:
 *      _Load_   - use IRI identifiers as parameters (+ normalized name as string if necessary, e.g. when fetching a term).
 *      _Create_ - use the instance to be created as parameter + IRI identifier if additional context is necessary (e.g. when creating a term).
 *      _Update_ - use the instance to be updated as parameter. It should contain all the necessary data.
 *      _Remove_ - use the instance to be removed as parameter.
 *
 * Naming conventions for CRUD operations:
 *      _load${ASSET(S)}_ - loading assets from the server, e.g. `loadVocabulary`
 *      _create${ASSET}_  - creating an asset, e.g. `createVocabulary`
 *      _update${ASSET}_  - updating an asset, e.g. `updateVocabulary`
 *      _remove${ASSET}_  - removing an asset, e.g. `removeVocabulary`
 *
 * TODO Consider splitting this file into multiple, it is becoming too long
 */

/**
 * Stores pending promises with requests the backend, mostly calls to get labels or TermInfo, where it happens that
 * multiple requests to get the same resource are send almost simultaneously. This allows reusing the same promise.
 */
export const pendingRequests: { [key: string]: Promise<any> } = {};

/**
 * @returns true if there is a pending action that has not been aborted
 */
export function isActionRequestPending(state: TermItState, action: Action) {
  let pendingAction = state.pendingActions[action.type as ActionType];
  let isAborted = isActionStatusAborted(pendingAction);

  return pendingAction !== undefined && !isAborted;
}

/**
 * @returns True if the status is AbortController with aborted signal, false otherwise
 */
export function isActionStatusAborted(
  status: PendingAsyncAction | undefined
): boolean {
  return status?.abortController?.signal.aborted === true;
}

/**
 * Checks if a pending action exists in the TermItState,
 * and if it does and the AbortController is available in the state, the pending action is aborted.
 */
export function abortPendingActionRequest(state: TermItState, action: Action) {
  const pendingAction = state.pendingActions[action.type as ActionType];
  if (pendingAction?.abortController) {
    pendingAction.abortController.abort();
  }
}

export function createVocabulary(vocabulary: Vocabulary) {
  const action = {
    type: ActionType.CREATE_VOCABULARY,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    return Ajax.post(
      Constants.API_PREFIX + "/vocabularies",
      content(vocabulary.toJsonLd())
    )
      .then((resp: AxiosResponse) => {
        dispatch(asyncActionSuccess(action));
        dispatch(loadVocabularies());
        dispatch(
          SyncActions.publishMessage(
            new Message(
              { messageId: "vocabulary.created.message" },
              MessageType.SUCCESS
            )
          )
        );
        return resp.headers[Constants.Headers.LOCATION];
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
        return undefined;
      });
  };
}

export function loadVocabulary(iri: IRI, timestamp?: string) {
  const action = {
    type: ActionType.LOAD_VOCABULARY,
    iri: IRIImpl.toString(iri),
  };
  return (dispatch: ThunkDispatch, getState: () => TermItState) => {
    if (isActionRequestPending(getState(), action)) {
      return Promise.resolve({});
    }
    dispatch(asyncActionRequest(action, true));
    const actualIri = Utils.resolveVocabularyIriFromRoute(
      { name: iri.fragment, timestamp },
      iri.namespace ? `namespace=${iri.namespace}` : "",
      getState().configuration
    );
    return Ajax.get(
      `${getApiPrefix(getState())}/vocabularies/${actualIri.fragment}`,
      param("namespace", actualIri.namespace)
    )
      .then((data: object) =>
        JsonLdUtils.compactAndResolveReferences<VocabularyData>(
          data,
          VOCABULARY_CONTEXT
        )
      )
      .then((data: VocabularyData) => {
        dispatch(loadImportedVocabulariesIntoState(actualIri));
        dispatch(loadTermCount(actualIri));
        return dispatch(
          asyncActionSuccessWithPayload(action, new Vocabulary(data))
        );
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

function loadImportedVocabulariesIntoState(vocabularyIri: IRI) {
  const action = {
    type: ActionType.LOAD_VOCABULARY_IMPORTS,
  };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.get(
      `${getApiPrefix(getState())}/vocabularies/${
        vocabularyIri.fragment
      }/imports`,
      param("namespace", vocabularyIri.namespace)
    )
      .then((data) => dispatch(asyncActionSuccessWithPayload(action, data)))
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

/**
 * Loads vocabularies imported (directly or transitively) by the vocabulary with the specified IRI.
 */
export function loadImportedVocabularies(vocabularyIri: IRI) {
  const action = {
    type: ActionType.LOAD_VOCABULARY_IMPORTS,
  };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    if (isActionRequestPending(getState(), action)) {
      return Promise.resolve([]);
    }
    dispatch(asyncActionRequest(action, true));
    return Ajax.get(
      Constants.API_PREFIX +
        "/vocabularies/" +
        vocabularyIri.fragment +
        "/imports",
      param("namespace", vocabularyIri.namespace)
    )
      .then((data) => {
        dispatch(asyncActionSuccess(action));
        return data;
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
        return [];
      });
  };
}

export function loadResource(iri: IRI) {
  const action = {
    type: ActionType.LOAD_RESOURCE,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    return Ajax.get(
      Constants.API_PREFIX + "/resources/" + iri.fragment,
      param("namespace", iri.namespace)
    )
      .then((data: object) =>
        JsonLdUtils.compactAndResolveReferences<ResourceData>(
          data,
          DOCUMENT_CONTEXT
        )
      )
      .then((data: ResourceData) => {
        const resource = AssetFactory.createResource(data);
        dispatch(asyncActionSuccessWithPayload(action, resource));
        return resource;
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
        return null;
      });
  };
}

export function createFileInDocument(file: TermItFile, documentIri: IRI) {
  const action = {
    type: ActionType.CREATE_RESOURCE,
  };
  return (dispatch: ThunkDispatch) =>
    Ajax.post(
      `${Constants.API_PREFIX}/identifiers`,
      params({
        name: file.label,
        contextIri: documentIri,
        assetType: "FILE",
      })
    ).then((response) => {
      dispatch(asyncActionRequest(action));
      file.iri = response.data;
      return Ajax.post(
        `${Constants.API_PREFIX}/resources/${documentIri.fragment}/files`,
        content(file.toJsonLd()).param("namespace", documentIri.namespace)
      )
        .then((resp: AxiosResponse) => {
          dispatch(asyncActionSuccess(action));
          dispatch(
            SyncActions.publishMessage(
              new Message(
                { messageId: "resource.created.message" },
                MessageType.SUCCESS
              )
            )
          );
          return resp.headers[Constants.Headers.LOCATION];
        })
        .catch((error: ErrorData) => {
          dispatch(asyncActionFailure(action, error));
          dispatch(
            SyncActions.publishMessage(new Message(error, MessageType.ERROR))
          );
          return undefined;
        });
    });
}

export function removeFileFromDocument(file: TermItFile, documentIri: IRI) {
  const action = {
    type: ActionType.REMOVE_RESOURCE,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    const fileIri = VocabularyUtils.create(file.iri);
    return Ajax.delete(
      Constants.API_PREFIX +
        "/resources/" +
        documentIri.fragment +
        "/files/" +
        fileIri.fragment,
      param("namespace", fileIri.namespace)
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        dispatch(loadResource(documentIri));
        dispatch(
          SyncActions.publishMessage(
            new Message(
              { messageId: "resource.removed.message" },
              MessageType.SUCCESS
            )
          )
        );
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function uploadFileContent(
  fileIri: IRI,
  data: File,
  reason: ResourceSaveReason
) {
  const action = {
    type: ActionType.SAVE_FILE_CONTENT,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return uploadFile(fileIri, data, reason)
      .then(() => {
        dispatch(asyncActionSuccess(action));
        return dispatch(
          SyncActions.publishMessage(
            new Message(
              {
                messageId: "file.content.upload.success",
                values: { fileName: data.name },
              },
              MessageType.SUCCESS
            )
          )
        );
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

function uploadFile(fileIri: IRI, data: Blob, reason: ResourceSaveReason) {
  const formData = new FormData();
  formData.append("file", data, fileIri.fragment);
  formData.append("reason", reason);
  return Ajax.put(
    Constants.API_PREFIX + "/resources/" + fileIri.fragment + "/content",
    contentType(Constants.MULTIPART_FORM_DATA)
      .formData(formData)
      .param("namespace", fileIri.namespace)
  );
}

export function removeVocabulary(vocabulary: Vocabulary) {
  const iri = VocabularyUtils.create(vocabulary.iri);
  return removeAsset(
    iri,
    iri.namespace,
    ActionType.REMOVE_VOCABULARY,
    "vocabularies",
    loadVocabularies,
    "vocabulary.removed.message",
    Routes.vocabularies
  );
}

/**
 * Removes a term and optionally configures handling of its dependent data.
 * Omitting options preserves the server's default removal behavior.
 *
 * @param term term to remove
 * @param removalOptions handling of sub-terms, occurrences, and relationships
 */
export function removeTerm(term: Term, removalOptions?: TermRemovalOptions) {
  const vocabularyIri = VocabularyUtils.create(term.vocabulary!.iri!);
  const additionalParams = removalOptions
    ? new Map([
        ["subTermsStrategy", removalOptions.subTermsStrategy],
        ["removeOccurrences", removalOptions.removeOccurrences.toString()],
        ["removeRelationships", removalOptions.removeRelationships.toString()],
      ])
    : undefined;
  return removeAsset(
    VocabularyUtils.create(term.iri),
    vocabularyIri.namespace,
    ActionType.REMOVE_VOCABULARY_TERM,
    "vocabularies/" + vocabularyIri.fragment + "/terms",
    () => loadVocabulary(vocabularyIri),
    "term.removed.message",
    Routes.vocabularySummary,
    {
      params: new Map([["name", vocabularyIri.fragment]]),
      query: vocabularyIri.namespace
        ? new Map([["namespace", vocabularyIri.namespace]])
        : undefined,
    },
    additionalParams
  );
}

export function removeAsset(
  iri: IRI,
  namespace: string | undefined,
  type: string,
  assetPathFragment: string,
  load: () => (dispatch: ThunkDispatch, getState: GetStoreState) => Promise<{}>,
  messageId: string,
  transitionRoute: Route,
  options?: {},
  additionalParams?: Map<string, string>
) {
  const action: RemoveAssetAction = { type, iri: IRIImpl.toString(iri) };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    const requestConfig = param("namespace", namespace);
    additionalParams?.forEach((value, key) => requestConfig.param(key, value));
    return Ajax.delete(
      Constants.API_PREFIX + "/" + assetPathFragment + "/" + iri.fragment,
      requestConfig
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        dispatch(load());
        Routing.transitionTo(transitionRoute, options);
        return dispatch(
          SyncActions.publishMessage(
            new Message({ messageId }, MessageType.SUCCESS)
          )
        );
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

/**
 * Loads vocabularies into the store only if there were not loaded yet.
 *
 * @return Already loaded vocabularies or newly loaded vocabularies if they were not loaded yet.
 */
export function loadVocabulariesIfNotLoaded() {
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    const { areVocabulariesLoaded, vocabularies } = getState();
    if (areVocabulariesLoaded) {
      return Promise.resolve(vocabularies);
    }
    return dispatch(loadVocabularies());
  };
}

export function loadVocabularies() {
  const action = {
    type: ActionType.LOAD_VOCABULARIES,
  };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    if (isActionRequestPending(getState(), action)) {
      return Promise.resolve({});
    }
    dispatch(asyncActionRequest(action, true));
    return Ajax.get(`${getApiPrefix(getState())}/vocabularies`)
      .then((data: object[]) =>
        data.length !== 0
          ? JsonLdUtils.compactAndResolveReferencesAsArray<VocabularyData>(
              data,
              VOCABULARY_CONTEXT
            )
          : []
      )
      .then((data: VocabularyData[]) =>
        dispatch(
          asyncActionSuccessWithPayload(
            action,
            data.map((v) => new Vocabulary(v))
          )
        )
      )
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function loadAllTerms(
  fetchOptions: TermFetchParams<any>,
  namespace?: string
) {
  return genericLoadTerms(
    ActionType.FETCH_ALL_TERMS,
    "",
    {
      searchString: fetchOptions.searchString,
      includeTerms: fetchOptions.includeTerms,
      flat: fetchOptions.flatList,
      namespace,
    },
    fetchOptions
  );
}

export function loadTerms(
  fetchOptions: TermFetchParams<any>,
  vocabularyIri: IRI
) {
  return genericLoadTerms(
    ActionType.FETCH_VOCABULARY_TERMS,
    `/vocabularies/${vocabularyIri.fragment}`,
    {
      searchString: fetchOptions.searchString,
      includeImported: fetchOptions.includeImported,
      includeRelated: fetchOptions.includeRelated,
      includeTerms: fetchOptions.includeTerms,
      flat: fetchOptions.flatList,
      namespace: vocabularyIri.namespace,
    },
    fetchOptions
  );
}

export function genericLoadTerms(
  type: string,
  prefix: string,
  target: any,
  fetchOptions: TermFetchParams<any>
) {
  const action = { type };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    dispatch(asyncActionRequest(action, true));
    let url = `${getApiPrefix(getState())}${prefix}/terms`;
    if (fetchOptions.optionID) {
      const parentIri = VocabularyUtils.create(fetchOptions.optionID as string);
      url = `${getApiPrefix(getState())}/terms/${parentIri.fragment}/subterms`;
      target.namespace = parentIri.namespace;
    } else if (!fetchOptions.searchString && !fetchOptions.flatList) {
      url += "/roots";
    }
    return Ajax.get(
      url,
      params(
        Object.assign(
          target,
          Utils.createPagingParams(fetchOptions.offset, fetchOptions.limit)
        )
      )
    )
      .then((data: object[]) =>
        data.length !== 0
          ? JsonLdUtils.compactAndResolveReferencesAsArray<TermData>(
              data,
              TERM_CONTEXT
            )
          : []
      )
      .then((data: TermData[]) => {
        dispatch(asyncActionSuccess(action));
        return data.map((d) => new Term(d));
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return [];
      });
  };
}

export function loadTermInfoByIri(
  termIri: IRI,
  abortController: AbortController = new AbortController()
) {
  const action = {
    type: ActionType.LOAD_TERM_INFO,
  };
  const strIri = IRIImpl.toString(termIri);
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    if (getState().termInfoCache[strIri]) {
      return Promise.resolve(getState().termInfoCache[strIri]);
    }
    if (pendingRequests[strIri] !== undefined) {
      return pendingRequests[strIri];
    }
    dispatch(asyncActionRequest(action, true, abortController));
    const promise = Ajax.get(
      `${getApiPrefix(getState())}/terms/${termIri.fragment}/info`,
      param("namespace", termIri.namespace).signal(abortController)
    )
      .then((data: object) =>
        JsonLdUtils.compactAndResolveReferences<TermInfo>(data, TERM_CONTEXT)
      )
      .then((data: TermInfo) => {
        dispatch(asyncActionSuccess(action));
        return data;
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return null;
      })
      .finally(() => {
        delete pendingRequests[strIri];
      });
    pendingRequests[strIri] = promise;
    return promise;
  };
}

export function loadTermByIri(
  termIri: IRI,
  abortController: AbortController = new AbortController()
) {
  const action = {
    type: ActionType.LOAD_TERM_BY_IRI,
  };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    dispatch(asyncActionRequest(action, true, abortController));
    return Ajax.get(
      `${getApiPrefix(getState())}/terms/${termIri.fragment}`,
      param("namespace", termIri.namespace).signal(abortController)
    )
      .then((data: object) =>
        JsonLdUtils.compactAndResolveReferences<TermData>(data, TERM_CONTEXT)
      )
      .then((data: TermData) => {
        dispatch(asyncActionSuccess(action));
        return new Term(data);
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return null;
      });
  };
}

export function loadTypes() {
  const action = {
    type: ActionType.LOAD_TYPES,
  };
  return (dispatch: ThunkDispatch, getState: GetStoreState): Promise<any> => {
    if (!TermItState.isEmpty(getState().types)) {
      // No need to load types if they are already loaded
      return Promise.resolve([]);
    }
    dispatch(asyncActionRequest(action));
    return Ajax.get(Constants.API_PREFIX + "/language/types")
      .then((data: object[]) =>
        data.length !== 0
          ? JsonLdUtils.compactAndResolveReferencesAsArray<TermData>(
              data,
              TERM_CONTEXT
            )
          : []
      )
      .then((data: TermData[]) => {
        return data.map((term: TermData) => {
          if (term.subTerms) {
            term.plainSubTerms = Utils.sanitizeArray(term.subTerms).map(
              (subTerm) => subTerm.iri
            );
          }
          return new Term(term);
        });
      })
      .then((result: Term[]) =>
        dispatch(asyncActionSuccessWithPayload(action, result))
      )
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function loadTermStates() {
  const action = { type: ActionType.LOAD_STATES };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    if (!TermItState.isEmpty(getState().states)) {
      return Promise.resolve({});
    }
    dispatch(asyncActionRequest(action, true));
    return Ajax.get(`${Constants.API_PREFIX}/language/states`)
      .then((data) =>
        JsonLdUtils.compactAndResolveReferencesAsArray<RdfsResourceData>(
          data,
          RDFS_RESOURCE_CONTEXT
        )
      )
      .then((stateData: RdfsResourceData[]) =>
        stateData.map((sd) => new RdfsResource(sd))
      )
      .then((states: RdfsResource[]) =>
        dispatch(asyncActionSuccessWithPayload(action, states))
      )
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function executeFileTextAnalysis(fileIri: IRI, vocabularyIri: string) {
  const action = {
    type: ActionType.EXECUTE_FILE_TEXT_ANALYSIS,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    const reqParams: any = {};
    reqParams.namespace = fileIri.namespace;
    if (vocabularyIri) {
      reqParams.vocabulary = vocabularyIri;
    }
    return Ajax.put(
      Constants.API_PREFIX +
        "/resources/" +
        fileIri.fragment +
        "/text-analysis",
      params(reqParams)
    )
      .then(() => {
        return dispatch(asyncActionSuccess(action));
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function executeTextAnalysisOnAllTerms(vocabularyIri: IRI) {
  const action = {
    type: ActionType.EXECUTE_TEXT_ANALYSIS_ON_ALL_DEFINITIONS,
  };

  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));

    return Ajax.put(
      Constants.API_PREFIX +
        "/vocabularies/" +
        vocabularyIri.fragment +
        "/terms/text-analysis",
      params({ namespace: vocabularyIri.namespace })
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        return dispatch(
          publishMessage(
            new Message(
              {
                messageId: "vocabulary.text-analysis.invoke.message",
              },
              MessageType.SUCCESS
            )
          )
        );
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function executeTextAnalysisOnAllVocabularies() {
  const action = {
    type: ActionType.EXECUTE_TEXT_ANALYSIS_ON_ALL_VOCABULARIES,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    return Ajax.get(Constants.API_PREFIX + "/vocabularies/text-analysis")
      .then(() => {
        dispatch(asyncActionSuccess(action));
        return dispatch(
          publishMessage(
            new Message(
              {
                messageId: "vocabulary.all.text-analysis.invoke.message",
              },
              MessageType.SUCCESS
            )
          )
        );
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function loadFileContent(fileIri: IRI) {
  const action = {
    type: ActionType.LOAD_FILE_CONTENT,
  };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    if (isActionRequestPending(getState(), action)) {
      return Promise.resolve({});
    }
    dispatch(asyncActionRequest(action, true));
    return Ajax.get(
      Constants.API_PREFIX + "/resources/" + fileIri.fragment + "/content",
      param("namespace", fileIri.namespace)
    )
      .then((data: object) => data.toString())
      .then((data: string) =>
        dispatch(asyncActionSuccessWithPayload(action, data))
      )
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function hasFileContent(fileIri: IRI) {
  const action = { type: ActionType.HAS_FILE_CONTENT };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.head(
      Constants.API_PREFIX + "/resources/" + fileIri.fragment + "/content",
      param("namespace", fileIri.namespace)
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        return true;
      })
      .catch(() => {
        // No problem here, 404 is the most likely reason
        dispatch(asyncActionSuccess(action));
        return false;
      });
  };
}

export function saveFileContent(
  fileIri: IRI,
  fileContent: string,
  reason: ResourceSaveReason
) {
  const action = {
    type: ActionType.SAVE_FILE_CONTENT,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    const fileBlob = new Blob([fileContent], { type: "text/html" });
    return uploadFile(fileIri, fileBlob, reason)
      .then(() => dispatch(asyncActionSuccess(action)))
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function updateTerm(term: Term) {
  const action: UpdateAssetAction = {
    type: ActionType.UPDATE_TERM,
    iri: term.iri,
  };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    dispatch(asyncActionRequest(action));
    const termIri = VocabularyUtils.create(term.iri);
    const vocabularyIri = VocabularyUtils.create(term.vocabulary!.iri!);
    const reqUrl =
      Constants.API_PREFIX +
      "/vocabularies/" +
      vocabularyIri.fragment +
      "/terms/" +
      termIri.fragment;
    // Vocabulary namespace defines also term namespace
    return Ajax.put(
      reqUrl,
      content(
        term.toJsonLd(selectMultilingualCustomAttributeIris(getState()))
      ).params({
        namespace: vocabularyIri.namespace,
      })
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        dispatch(
          publishNotification({
            source: { type: NotificationType.ASSET_UPDATED },
            original: getState().selectedTerm,
            updated: term,
          })
        );
        return dispatch(
          publishMessage(
            new Message(
              { messageId: "term.updated.message" },
              MessageType.SUCCESS
            )
          )
        );
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

export function updateResource(res: Resource) {
  const action: UpdateAssetAction = {
    type: ActionType.UPDATE_RESOURCE,
    iri: res.iri,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    const resourceIri = VocabularyUtils.create(res.iri);
    return Ajax.put(
      Constants.API_PREFIX + "/resources/" + resourceIri.fragment,
      content(res.toJsonLd()).params({ namespace: resourceIri.namespace })
    )
      .then(() => dispatch(asyncActionSuccess(action)))
      .then(() => {
        dispatch(
          publishMessage(
            new Message(
              { messageId: "resource.updated.message" },
              MessageType.SUCCESS
            )
          )
        );
        return dispatch(loadResource(resourceIri));
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
        return null;
      });
  };
}

export function updateVocabulary(vocabulary: Vocabulary) {
  const action: UpdateAssetAction = {
    type: ActionType.UPDATE_VOCABULARY,
    iri: vocabulary.iri,
  };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    dispatch(asyncActionRequest(action, true));
    const vocabularyIri = VocabularyUtils.create(vocabulary.iri);
    const reqUrl =
      Constants.API_PREFIX + "/vocabularies/" + vocabularyIri.fragment;
    return Ajax.put(
      reqUrl,
      content(
        vocabulary.toJsonLd(selectMultilingualCustomAttributeIris(getState()))
      ).params({
        namespace: vocabularyIri.namespace,
      })
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        dispatch(
          publishNotification({
            source: { type: NotificationType.ASSET_UPDATED },
            original: getState().vocabulary,
            updated: vocabulary,
          })
        );
        dispatch(loadVocabulary(vocabularyIri));
        return dispatch(
          publishMessage(
            new Message(
              { messageId: "vocabulary.updated.message" },
              MessageType.SUCCESS
            )
          )
        );
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return dispatch(
          SyncActions.publishMessage(new Message(error, MessageType.ERROR))
        );
      });
  };
}

/**
 * Fetches RDFS:label of a resource with the specified identifier.
 * @param iri Resource identifier
 */
export function getLabel(iri: string) {
  const action = {
    type: ActionType.GET_LABEL,
  };
  return (dispatch: ThunkDispatch, getState: () => TermItState) => {
    if (getState().labelCache[iri]) {
      return Promise.resolve(getState().labelCache[iri]);
    }
    if (pendingRequests[iri] !== undefined) {
      return pendingRequests[iri];
    }

    // currently active language
    const locale = getShortLocale(getState().intl.locale);

    dispatch(asyncActionRequest(action, true));
    const promise = Ajax.get(
      Constants.API_PREFIX + "/data/label",
      param("iri", iri).param("language", locale)
    )
      .then((data) => {
        const payload: Record<string, string> = {};
        payload[iri] = data;
        dispatch(asyncActionSuccessWithPayload(action, payload));
        return data;
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return undefined;
      })
      .finally(() => {
        delete pendingRequests[iri];
      });
    pendingRequests[iri] = promise;
    return promise;
  };
}

/**
 * Fetches properties existing in the server repository.
 */
export function getProperties() {
  const action = {
    type: ActionType.GET_PROPERTIES,
  };
  return getPropertiesImpl<RdfsResourceData, RdfsResource>(
    action,
    "/data/properties",
    (d) => new RdfsResource(d),
    (state) => state.properties
  );
}

export function getPropertiesImpl<
  T extends RdfsResourceData,
  E extends RdfsResource
>(
  action: Action,
  endpoint: string,
  mapper: (data: T) => E,
  selector: (state: TermItState) => Array<E>
) {
  return (dispatch: ThunkDispatch, getState: () => TermItState) => {
    if (selector(getState()).length > 0) {
      return;
    }
    dispatch(asyncActionRequest(action, true));
    return Ajax.get(Constants.API_PREFIX + endpoint)
      .then((data: object[]) =>
        JsonLdUtils.compactAndResolveReferencesAsArray<T>(
          data,
          RDFS_RESOURCE_CONTEXT
        )
      )
      .then((data: T[]) =>
        dispatch(asyncActionSuccessWithPayload(action, data.map(mapper)))
      )
      .catch((error: ErrorData) => dispatch(asyncActionFailure(action, error)));
  };
}

export function createProperty(property: RdfsResource) {
  const action = {
    type: ActionType.CREATE_PROPERTY,
  };
  return createPropertyImpl(property, action, "/data/properties");
}

export function createPropertyImpl(
  property: { toJsonLd: () => object },
  action: Action,
  endpoint: string
) {
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.post(
      Constants.API_PREFIX + endpoint,
      content(property.toJsonLd())
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        dispatch(
          publishMessage(
            new Message(
              { messageId: "properties.edit.new.success" },
              MessageType.SUCCESS
            )
          )
        );
      })
      .catch((error: ErrorData) => dispatch(asyncActionFailure(action, error)));
  };
}

export function loadLatestTextAnalysisRecord(resourceIri: IRI) {
  const action = {
    type: ActionType.LOAD_LATEST_TEXT_ANALYSIS_RECORD,
  };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    return Ajax.get(
      Constants.API_PREFIX +
        "/resources/" +
        resourceIri.fragment +
        "/text-analysis/records/latest",
      param("namespace", resourceIri.namespace)
    )
      .then((data: object) =>
        JsonLdUtils.compactAndResolveReferences<TextAnalysisRecordData>(
          data,
          TEXT_ANALYSIS_RECORD_CONTEXT
        )
      )
      .then((data: TextAnalysisRecordData) => {
        dispatch(asyncActionSuccess(action));
        return new TextAnalysisRecord(data);
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return null;
      });
  };
}

export function loadHistory(
  asset: Asset,
  filterData?: VocabularyContentChangeFilterData
) {
  const assetIri = VocabularyUtils.create(asset.iri);
  const historyConf = resolveHistoryLoadingParams(asset, assetIri);
  const action = { type: historyConf.actionType };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    let params = historyConf.params;
    if (filterData) {
      for (const [key, value] of Object.entries(filterData)) {
        params = params.param(key, value);
      }
      params = params.param("changeType", getChangeTypeUri(filterData));
    }
    return Ajax.get(historyConf.url, params)
      .then((data) =>
        JsonLdUtils.compactAndResolveReferencesAsArray<ChangeRecordData>(
          data,
          CHANGE_RECORD_CONTEXT
        )
      )
      .then((data: ChangeRecordData[]) => {
        dispatch(asyncActionSuccess(action));
        return data.map((d) => AssetFactory.createChangeRecord(d));
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return [];
      });
  };
}

function resolveHistoryLoadingParams(asset: Asset, assetIri: IRI) {
  const types = Utils.sanitizeArray(asset.types);
  const params = param("namespace", assetIri.namespace);
  if (types.indexOf(VocabularyUtils.TERM) !== -1) {
    return {
      actionType: ActionType.LOAD_TERM_HISTORY,
      url: `${Constants.API_PREFIX}/terms/${assetIri.fragment}/history`,
      params,
    };
  } else if (types.indexOf(VocabularyUtils.VOCABULARY) !== -1) {
    return {
      actionType: ActionType.LOAD_VOCABULARY_HISTORY,
      url: `${Constants.API_PREFIX}/vocabularies/${assetIri.fragment}/history`,
      params,
    };
  } else if (
    types.indexOf(VocabularyUtils.SKOS_COLLECTION) !== -1 &&
    asset instanceof SkosCollection
  ) {
    const vocabularyUri = VocabularyUtils.create(asset.vocabulary.iri);
    const collectionParams = param("namespace", vocabularyUri.namespace).param(
      "collectionNamespace",
      assetIri.namespace
    );
    return {
      actionType: ActionType.LOAD_COLLECTION_HISTORY,
      url: `${Constants.API_PREFIX}/vocabularies/${vocabularyUri.fragment}/collections/${assetIri.fragment}/history`,
      params: collectionParams,
    };
  }
  throw new TypeError("Asset " + asset + "does not support history.");
}

/**
 * Fetches content type for file with given IRI
 * @param fileIri Resource identifier
 * @return MIME type
 */
export function getContentType(fileIri: IRI) {
  const action = { type: ActionType.GET_FILE_CONTENT_TYPE };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.head(
      Constants.API_PREFIX + "/resources/" + fileIri.fragment + "/content",
      param("namespace", fileIri.namespace)
    )
      .then((resp: AxiosResponse) => {
        dispatch(asyncActionSuccess(action));
        const s = resp.headers[Constants.Headers.CONTENT_TYPE];
        return s ? s : null;
      })
      .catch(() => {
        // No problem here, 404 is the most likely reason
        dispatch(asyncActionSuccess(action));
        return null;
      });
  };
}

export function invalidateCaches() {
  const action = { type: ActionType.INVALIDATE_CACHES };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    return Ajax.delete(`${Constants.API_PREFIX}/admin/cache`)
      .then(() => dispatch(asyncActionSuccess(action)))
      .then(() =>
        dispatch(
          publishMessage(
            new Message(
              {
                messageId:
                  "administration.maintenance.invalidateCaches.success",
              },
              MessageType.SUCCESS
            )
          )
        )
      )
      .catch((error) => dispatch(asyncActionFailure(action, error)));
  };
}

export function clearLongRunningTasksQueue() {
  const action = { type: ActionType.CLEAR_LONG_RUNNING_TASKS_QUEUE };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    return Ajax.delete(`${Constants.API_PREFIX}/admin/long-running-tasks`)
      .then(() => dispatch(asyncActionSuccess(action)))
      .then(() =>
        dispatch(
          publishMessage(
            new Message(
              {
                messageId:
                  "administration.maintenance.clearLongRunningTasksQueue.success",
              },
              MessageType.SUCCESS
            )
          )
        )
      )
      .catch((error) => dispatch(asyncActionFailure(action, error)));
  };
}

export function reloadFullTextSearch() {
  const action = { type: ActionType.RELOAD_FTS };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action));
    return Ajax.post(`${Constants.API_PREFIX}/admin/reload-fts`)
      .then(() => dispatch(asyncActionSuccess(action)))
      .then(() =>
        dispatch(
          publishMessage(
            new Message(
              {
                messageId: "administration.maintenance.reloadFTS.success",
              },
              MessageType.SUCCESS
            )
          )
        )
      )
      .catch((error) => dispatch(asyncActionFailure(action, error)));
  };
}

export function loadConfiguration() {
  const action = { type: ActionType.LOAD_CONFIGURATION };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.get(
      `${Constants.API_PREFIX}/configuration`,
      accept(Constants.JSON_LD_MIME_TYPE)
    )
      .then((data: object) =>
        JsonLdUtils.compactAndResolveReferences<Configuration>(
          data,
          CONFIGURATION_CONTEXT
        )
      )
      .then((data: Configuration) => {
        data.roles = Utils.sanitizeArray(data.roles).map(
          (d: UserRoleData) => new UserRole(d)
        );
        data.indexedLanguages = Utils.sanitizeArray(data.indexedLanguages);
        return dispatch(asyncActionSuccessWithPayload(action, data));
      })
      .catch((error) => dispatch(asyncActionFailure(action, error)));
  };
}

export function loadNews(language: string) {
  const action = { type: ActionType.LOAD_NEWS };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    const newsUrl =
      Constants.NEWS_MD_URL[language] ||
      Constants.NEWS_MD_URL[Constants.DEFAULT_LANGUAGE];
    return Ajax.get(newsUrl)
      .then((data: string) => {
        dispatch(asyncActionSuccess(action));
        return data;
      })
      .catch((error) => {
        dispatch(asyncActionFailure(action, error));
        return null;
      });
  };
}

export function removeSnapshot(snapshotIri: IRI) {
  const action = { type: ActionType.REMOVE_SNAPSHOT, snapshotIri };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.delete(
      `${Constants.API_PREFIX}/snapshots/${snapshotIri.fragment}`,
      param("namespace", snapshotIri.namespace)
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        dispatch(
          publishMessage(
            new Message(
              { messageId: "snapshot.removed.message" },
              MessageType.SUCCESS
            )
          )
        );
        return dispatch(
          publishNotification({
            source: { type: NotificationType.SNAPSHOT_COUNT_CHANGED },
          })
        );
      })
      .catch((error: ErrorData) => dispatch(asyncActionFailure(action, error)));
  };
}

/**
 * Rolls back the specified change to a term or vocabulary.
 *
 * Publishes a message describing the outcome and resolves to `true` when the
 * rollback succeeds or `false` when the request fails.
 *
 * @param changeRecord Record identifying the change to roll back
 * @returns Promise of boolean. {@code true} when the rollback was successful,
 *          {@code false} otherwise.
 */
export function rollbackChange(changeRecord: ChangeRecord) {
  const action = { type: ActionType.ROLLBACK_CHANGE };
  const recordIri = VocabularyUtils.create(changeRecord.iri);
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.post(
      `${Constants.API_PREFIX}/history/${recordIri.fragment}/rollback`,
      param("namespace", recordIri.namespace)
    )
      .then(() => {
        dispatch(asyncActionSuccess(action));
        dispatch(
          publishMessage(
            new Message(
              { messageId: "history.rollback.success" },
              MessageType.SUCCESS
            )
          )
        );
        return true;
      })
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        dispatch(
          publishMessage(
            new Message(
              { messageId: "history.rollback.failure" },
              MessageType.ERROR
            )
          )
        );
        return false;
      });
  };
}

export function migrateIdentifier(
  iris: IriMigrationPair,
  type: IriMigrationType,
  params?: MigrationParams
) {
  const action = { type: ActionType.MIGRATE_IDENTIFIER };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.post(
      `${Constants.API_PREFIX}/migration/identifier`,
      param("originalIri", iris.originalIri)
        .param("newIri", iris.newIri)
        .param("type", type)
        .param("preferredNamespace", params?.newPreferredNamespaceUri)
    )
      .then(() => {
        return dispatch(asyncActionSuccess(action));
      })
      .catch((error: ErrorData) => {
        let messageData = {
          ...error,
        };
        if (!messageData.message && !messageData.messageId) {
          messageData.messageId = "asset.migrate.iri.error.failure";
        }
        dispatch(publishMessage(new Message(messageData, MessageType.ERROR)));
        return dispatch(asyncActionFailure(action, error));
      });
  };
}
