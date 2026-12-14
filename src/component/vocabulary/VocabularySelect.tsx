import * as React from "react";
import { IntelligentTreeSelect } from "intelligent-tree-select";
import Vocabulary from "../../model/Vocabulary";
import TermItState from "../../model/TermItState";
import { useDispatch, useSelector } from "react-redux";
import { loadVocabulariesIfNotLoaded } from "../../action/AsyncActions";
import { useI18n } from "../hook/useI18n";
import { ThunkDispatch } from "../../util/Types";
import { getLocalized } from "../../model/MultilingualString";
import { getShortLocale } from "../../util/IntlUtil";

interface VocabularySelectProps {
  id?: string;
  value: Vocabulary | null;
  onChange: (vocabulary: Vocabulary) => void;
}

const VocabularySelect: React.FC<VocabularySelectProps> = (props) => {
  const { value, onChange } = props;
  const vocabularies = useSelector((state: TermItState) => state.vocabularies);
  const dispatch: ThunkDispatch = useDispatch();
  React.useEffect(() => {
    dispatch(loadVocabulariesIfNotLoaded());
  }, [dispatch, vocabularies]);
  const { i18n, locale } = useI18n();

  return (
    <IntelligentTreeSelect
      id={props.id}
      className="w-100"
      classNamePrefix="react-select"
      options={Object.values(vocabularies || {})}
      value={value}
      onChange={onChange}
      valueKey="iri"
      getOptionLabel={(option: Vocabulary) =>
        getLocalized(option.label, getShortLocale(locale))
      }
      multi={false}
      isClearable={false}
      renderAsTree={false}
      simpleTreeData={true}
      maxHeight={200}
      placeholder={i18n("vocabulary.select-vocabulary")}
      noResultsText={i18n("search.no-results")}
      loadingText={i18n("select.loading")}
    />
  );
};

export default VocabularySelect;
