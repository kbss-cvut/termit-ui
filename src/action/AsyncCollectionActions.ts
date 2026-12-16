import VocabularyUtils, { IRI } from "../util/VocabularyUtils";
import ActionType, { AsyncAction, AsyncFailureAction } from "./ActionType";
import {
  GetStoreState,
  PageRequest,
  PageRequestOptional,
  ThunkDispatch,
} from "../util/Types";
import Ajax, { param, params } from "../util/Ajax";
import Constants from "../util/Constants";
import {
  asyncActionFailure,
  asyncActionFailureWithMessage,
  asyncActionRequest,
  asyncActionSuccess,
  asyncActionSuccessWithPayload,
} from "./SyncActions";
import JsonLdUtils from "../util/JsonLdUtils";
import {
  CollectionMember,
  CollectionMemberData,
  CONTEXT,
  MEMBER_CONTEXT,
  SkosCollection,
  SkosCollectionData,
} from "../model/Collection";
import { ErrorData } from "../model/ErrorInfo";
import { EMPTY_PAGE, ResultPage } from "../model/ResultPage";
import { AxiosResponse, isCancel } from "axios";
import Term from "../model/Term";
import { selectMultilingualCustomAttributeIris } from "../store/StateSelectors";
import { recompactMultilingualCustomAttributeValues } from "../model/MultilingualString";

function path(vocabularyUri: IRI) {
  return `${Constants.API_PREFIX}/vocabularies/${vocabularyUri.fragment}/collections`;
}

function queryParams(collectionUri?: IRI, vocabularyUri?: IRI) {
  const builder = params({});
  if (collectionUri) {
    builder.param("collectionNamespace", collectionUri.namespace);
  }
  if (vocabularyUri) {
    builder.param("namespace", vocabularyUri.namespace);
  }
  return builder;
}

function createPage<T>(
  response: AxiosResponse,
  pageContent: T[]
): ResultPage<T> {
  return {
    totalCount: Number(response.headers[Constants.Headers.X_TOTAL_COUNT] ?? 0),
    pageContent,
  };
}

export function loadSkosCollection(collectionUri: IRI) {
  const action = { type: ActionType.LOAD_COLLECTION };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.get(
      `${Constants.API_PREFIX}/collections/${collectionUri.fragment}`,
      param("namespace", collectionUri.namespace)
    )
      .then((data) =>
        JsonLdUtils.compactAndResolveReferences<SkosCollectionData>(
          data,
          CONTEXT
        )
      )
      .then((data) => new SkosCollection(data))
      .then((dto) =>
        recompactMultilingualCustomAttributeValues(
          dto,
          getState().customAttributes
        )
      )
      .then((result) => dispatch(asyncActionSuccessWithPayload(action, result)))
      .catch((error: ErrorData) =>
        asyncActionFailureWithMessage(error, action, dispatch)
      );
  };
}

function parseIris(collection: SkosCollectionData) {
  const vocabularyUri = VocabularyUtils.create(collection.vocabulary.iri);
  const collectionUri = VocabularyUtils.create(collection.iri);
  return { vocabularyUri, collectionUri };
}

export function reloadSkosCollection(collection: SkosCollectionData) {
  return loadSkosCollection(VocabularyUtils.create(collection.iri));
}

export function loadAllSkosCollections(
  searchString: string,
  pageRequest: PageRequest,
  signal?: AbortSignal
) {
  const action = { type: ActionType.LOAD_ALL_COLLECTIONS };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.getResponse(
      `${Constants.API_PREFIX}/collections`,
      param("page", pageRequest.page.toString())
        .param("size", pageRequest.size.toString())
        .param("searchString", searchString)
        .signal(signal)
    )
      .then((response) => {
        return JsonLdUtils.compactAndResolveReferencesAsArray<SkosCollectionData>(
          response.data,
          CONTEXT
        )
          .then((data) => data.map((d) => new SkosCollection(d)))
          .then((pageContent) => createPage(response, pageContent))
          .then((page) =>
            dispatch(asyncActionSuccessWithPayload(action, page))
          );
      })
      .catch((error: ErrorData) => {
        if (isCancel(error)) {
          return dispatch(asyncActionFailure(action, error));
        }
        return asyncActionFailureWithMessage(error, action, dispatch);
      });
  };
}

export function loadVocabularySkosCollections(
  vocabularyUri: IRI,
  searchString: string,
  searchLanguage: string,
  pageRequest: PageRequest,
  signal?: AbortSignal
) {
  const action = { type: ActionType.LOAD_VOCABULARY_COLLECTIONS };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    return Ajax.getResponse(
      path(vocabularyUri),
      queryParams(undefined, vocabularyUri)
        .param("page", pageRequest.page.toString())
        .param("size", pageRequest.size.toString())
        .param("searchString", searchString)
        .param("searchLanguage", searchLanguage)
        .signal(signal)
    )
      .then((response) => {
        return JsonLdUtils.compactAndResolveReferencesAsArray<SkosCollectionData>(
          response.data,
          CONTEXT
        )
          .then((data) => data.map((d) => new SkosCollection(d)))
          .then((pageContent) => createPage(response, pageContent))
          .then((page) =>
            dispatch(asyncActionSuccessWithPayload(action, page))
          );
      })
      .catch((error: ErrorData) => {
        if (isCancel(error)) {
          return dispatch(asyncActionFailure(action, error));
        }
        return asyncActionFailureWithMessage(error, action, dispatch);
      });
  };
}

export function loadCollectionMembers(
  collection: SkosCollection,
  pageRequest: PageRequest,
  signal: AbortSignal | undefined
) {
  const action = { type: ActionType.LOAD_COLLECTION_MEMBERS };
  return (dispatch: ThunkDispatch): Promise<ResultPage<CollectionMember>> => {
    dispatch(asyncActionRequest(action, true));
    const { collectionUri, vocabularyUri } = parseIris(collection);

    return Ajax.getResponse(
      `${path(vocabularyUri)}/${collectionUri.fragment}/members`,
      queryParams(collectionUri, vocabularyUri)
        .param("page", pageRequest.page.toString())
        .param("size", pageRequest.size.toString())
        .signal(signal)
    )
      .then((response) =>
        JsonLdUtils.compactAndResolveReferencesAsArray<CollectionMemberData>(
          response.data,
          MEMBER_CONTEXT
        )
          .then((data) => data.map((d) => new CollectionMember(d)))
          .then((pageContent) => createPage(response, pageContent))
          .then((page) => {
            dispatch(asyncActionSuccess(action));
            return page;
          })
      )
      .catch((error: ErrorData) => {
        dispatch(asyncActionFailure(action, error));
        return EMPTY_PAGE;
      });
  };
}

export function updateCollectionMemberPosition(
  collection: SkosCollection,
  memberIri: string,
  originalPos: number,
  newPos: number
) {
  if (!collection.isOrdered()) {
    throw new Error(
      "Changing member order for unordered collection is not allowed"
    );
  }
  const action = { type: ActionType.UPDATE_COLLECTION_MEMBER_POSITION };
  return (
    dispatch: ThunkDispatch
  ): Promise<AsyncFailureAction | AsyncAction> => {
    dispatch(asyncActionRequest(action, true));
    const { vocabularyUri, collectionUri } = parseIris(collection);

    return Ajax.post(
      `${path(vocabularyUri)}/ordered/${
        collectionUri.fragment
      }/members/positions`,
      queryParams(collectionUri, vocabularyUri)
        .param("memberIri", memberIri)
        .param("originalPos", originalPos.toString())
        .param("newPos", newPos.toString())
    )
      .then(() => dispatch(asyncActionSuccess(action)))
      .catch((error: ErrorData) =>
        asyncActionFailureWithMessage(error, action, dispatch)
      );
  };
}

export function updateSkosCollection(collection: SkosCollection) {
  const action = { type: ActionType.UPDATE_COLLECTION };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    dispatch(asyncActionRequest(action, true));
    const { vocabularyUri, collectionUri } = parseIris(collection);

    return Ajax.put(
      `${path(vocabularyUri)}/${collectionUri.fragment}`,
      queryParams(collectionUri, vocabularyUri)
        .content(
          collection.toJsonLd(selectMultilingualCustomAttributeIris(getState()))
        )
        .contentType(Constants.JSON_LD_MIME_TYPE)
    )
      .then(() => dispatch(asyncActionSuccess(action)))
      .catch((error: ErrorData) =>
        asyncActionFailureWithMessage(error, action, dispatch)
      );
  };
}

export function createSkosCollection(collection: SkosCollection) {
  const action = { type: ActionType.CREATE_COLLECTION };
  return (dispatch: ThunkDispatch, getState: GetStoreState) => {
    dispatch(asyncActionRequest(action, true));
    const { vocabularyUri, collectionUri } = parseIris(collection);

    let endpoint = path(vocabularyUri);
    if (collection.isOrdered()) {
      endpoint += "/ordered";
    }

    return Ajax.post(
      endpoint,
      queryParams(collectionUri, vocabularyUri)
        .content(
          collection.toJsonLd(selectMultilingualCustomAttributeIris(getState()))
        )
        .contentType(Constants.JSON_LD_MIME_TYPE)
    )
      .then(() => dispatch(asyncActionSuccess(action)))
      .catch((error: ErrorData) =>
        asyncActionFailureWithMessage(error, action, dispatch)
      );
  };
}

export function removeSkosCollection(collection: SkosCollection) {
  const action = { type: ActionType.REMOVE_COLLECTION };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    const { vocabularyUri, collectionUri } = parseIris(collection);

    return Ajax.delete(
      `${path(vocabularyUri)}/${collectionUri.fragment}`,
      queryParams(collectionUri, vocabularyUri)
    )
      .then(() => dispatch(asyncActionSuccess(action)))
      .catch((error: ErrorData) =>
        asyncActionFailureWithMessage(error, action, dispatch)
      );
  };
}

export function loadAddCollectionMemberOptions(
  collection: SkosCollection,
  pageRequest: PageRequestOptional,
  searchString?: string
) {
  const action = { type: ActionType.LOAD_ADD_COLLECTION_MEMBER_OPTIONS };
  return (dispatch: ThunkDispatch): Promise<ResultPage<CollectionMember>> => {
    dispatch(asyncActionRequest(action, true));
    const { vocabularyUri, collectionUri } = parseIris(collection);

    return Ajax.getResponse(
      `${path(vocabularyUri)}/${collectionUri.fragment}/members/options`,
      queryParams(collectionUri, vocabularyUri)
        .param("page", pageRequest.page?.toString())
        .param("size", pageRequest.size?.toString())
        .param("searchString", searchString)
    )
      .then((response: AxiosResponse) =>
        JsonLdUtils.compactAndResolveReferencesAsArray<CollectionMemberData>(
          response.data,
          MEMBER_CONTEXT
        )
          .then((data) => data.map((d) => new CollectionMember(d)))
          .then((pageContent) => createPage(response, pageContent))
      )
      .catch((error: ErrorData) => {
        asyncActionFailureWithMessage(error, action, dispatch);
        return EMPTY_PAGE;
      });
  };
}

export function addCollectionMember(
  collection: SkosCollection,
  memberIri: string
) {
  const action = { type: ActionType.ADD_COLLECTION_MEMBER };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    const { vocabularyUri, collectionUri } = parseIris(collection);

    return Ajax.post(
      `${path(vocabularyUri)}/${collectionUri.fragment}/members`,
      queryParams(collectionUri, vocabularyUri).param("member", memberIri)
    )
      .then(() => dispatch(asyncActionSuccess(action)))
      .catch((error: ErrorData) =>
        asyncActionFailureWithMessage(error, action, dispatch)
      );
  };
}

export function removeCollectionMember(
  collection: SkosCollection,
  memberIri: string
) {
  const action = { type: ActionType.REMOVE_COLLECTION_MEMBER };
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));
    const { vocabularyUri, collectionUri } = parseIris(collection);

    return Ajax.delete(
      `${path(vocabularyUri)}/${collectionUri.fragment}/members`,
      queryParams(collectionUri, vocabularyUri).param("member", memberIri)
    )
      .then(() => dispatch(asyncActionSuccess(action)))
      .catch((error: ErrorData) =>
        asyncActionFailureWithMessage(error, action, dispatch)
      );
  };
}

export function loadCollectionsWithTerm(term: Term) {
  const action = { type: ActionType.LOAD_COLLECTIONS_WITH_TERM };
  const termIri = VocabularyUtils.create(term.iri);
  return (dispatch: ThunkDispatch) => {
    dispatch(asyncActionRequest(action, true));

    return Ajax.get(
      `${Constants.API_PREFIX}/terms/${termIri.fragment}/collections`,
      param("namespace", termIri.namespace)
    )
      .then((data) =>
        JsonLdUtils.compactAndResolveReferencesAsArray<SkosCollectionData>(
          data,
          CONTEXT
        )
          .then((dtos) => dtos.map((d) => new SkosCollection(d)))
          .then((result) =>
            dispatch(asyncActionSuccessWithPayload(action, result))
          )
      )
      .catch((error: ErrorData) =>
        asyncActionFailureWithMessage(error, action, dispatch)
      );
  };
}
