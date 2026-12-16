import { FunctionComponent, useCallback, useMemo } from "react";
import { FetchOptionsFn, IntelligentTreeSelect } from "intelligent-tree-select";
import { useDispatch } from "react-redux";
import {
  loadAllSkosCollections,
  loadVocabularySkosCollections,
} from "../../action/AsyncCollectionActions";
import { SkosCollection, SkosCollectionData } from "../../model/Collection";
import Constants from "../../util/Constants";
import { getShortLocale } from "../../util/IntlUtil";
import { ThunkDispatch } from "../../util/Types";
import Utils from "../../util/Utils";
import VocabularyUtils from "../../util/VocabularyUtils";
import { useI18n } from "../hook/useI18n";
import Vocabulary from "../../model/Vocabulary";
import { EMPTY_PAGE, ResultPage } from "../../model/ResultPage";
import { CollectionMemberSelectOption } from "./CollectionMemberSelectOption";
import { getLocalized } from "../../model/MultilingualString";
import {
  AsyncActionSuccess,
  AsyncFailureAction,
} from "../../action/ActionType";

export type CollectionSelectProps = {
  vocabulary?: Vocabulary;
  // collections that will not be offered by the select
  exclude?: SkosCollectionData[];
} & (
  | {
      multi?: false;
      value: SkosCollectionData | string | null;
      setValue: (value: SkosCollectionData | null) => void;
    }
  | {
      multi: true;
      value: SkosCollectionData[] | string[];
      setValue: (value: readonly SkosCollectionData[]) => void;
    }
);

/**
 * Select offering SKOS collections of the specified vocabulary
 */
export const CollectionSelect: FunctionComponent<CollectionSelectProps> = (
  props
) => {
  const { vocabulary, value, exclude, multi = false } = props;
  const setValue = (
    selected: SkosCollectionData | readonly SkosCollectionData[] | null
  ) => {
    if (props.multi) {
      props.setValue((selected as readonly SkosCollectionData[]) ?? []);
    } else {
      props.setValue(selected as SkosCollectionData | null);
    }
  };
  const { locale } = useI18n();
  const shortLocale = getShortLocale(locale);
  const dispatch: ThunkDispatch = useDispatch();

  const fetchOptions: FetchOptionsFn<SkosCollectionData> = useCallback(
    (options) => {
      const { page, size } = Utils.createPagingParams(
        options.offset,
        options.limit
      );
      const pageRequest = {
        page: page ?? 0,
        size: size ?? Constants.DEFAULT_TREE_SELECT_FETCH_SIZE,
      };
      let promise: Promise<
        AsyncFailureAction | AsyncActionSuccess<ResultPage<SkosCollection>>
      >;
      if (vocabulary?.iri) {
        promise = dispatch(
          loadVocabularySkosCollections(
            VocabularyUtils.create(vocabulary.iri),
            options.searchString ?? "",
            shortLocale,
            pageRequest
          )
        );
      } else {
        promise = dispatch(
          loadAllSkosCollections(options.searchString ?? "", pageRequest)
        );
      }
      return promise.then((result) =>
        "payload" in result
          ? result.payload.pageContent
          : EMPTY_PAGE.pageContent
      );
    },
    [dispatch, shortLocale, vocabulary?.iri]
  );

  // Excluded collections are hidden here instead of being removed from the fetched pages,
  // the tree select stops loading further pages once it receives a page that is not full.
  const excludedIris = useMemo(
    () => new Set(exclude?.map((collection) => collection.iri)),
    [exclude]
  );
  const filterOption = useCallback(
    (option: { data: SkosCollectionData }) =>
      !excludedIris.has(option.data.iri),
    [excludedIris]
  );

  const getOptionLabel = useCallback(
    (option: SkosCollectionData) => getLocalized(option.title, locale),
    [locale]
  );

  return (
    <IntelligentTreeSelect<SkosCollectionData, boolean, true>
      key={vocabulary?.iri}
      onChange={setValue}
      value={value}
      fetchOptions={fetchOptions}
      fetchLimit={Constants.DEFAULT_TREE_SELECT_FETCH_SIZE}
      // filterOption is passed to the underlying react-select, but missing in the tree select types
      {...{ filterOption }}
      maxHeight={200}
      multi={multi}
      isClearable={true}
      renderAsTree={false}
      menuIsFloating={true}
      placeholder={""}
      optionRenderer={(props) => (
        <CollectionMemberSelectOption
          {...props}
          displayCollectionIcon={false}
        />
      )}
      getOptionLabel={getOptionLabel}
      valueKey={"iri"}
    />
  );
};
