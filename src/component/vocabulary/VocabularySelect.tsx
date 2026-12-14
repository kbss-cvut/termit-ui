import * as React from "react";
import { IntelligentTreeSelect } from "intelligent-tree-select";
import { FormGroup } from "reactstrap";
import Vocabulary from "../../model/Vocabulary";
import TermItState from "../../model/TermItState";
import { useDispatch, useSelector } from "react-redux";
import { loadVocabulariesIfNotLoaded } from "../../action/AsyncActions";
import { useI18n } from "../hook/useI18n";
import { ThunkDispatch } from "../../util/Types";
import { getLocalized } from "../../model/MultilingualString";
import { getShortLocale } from "../../util/IntlUtil";

type VocabularySelectProps = { id?: string; label?: React.ReactNode } & (
  | {
      multi?: false;
      value: Vocabulary | string | null;
      onChange: (vocabulary: Vocabulary) => void;
    }
  | {
      multi: true;
      value: Vocabulary[] | string[];
      onChange: (vocabularies: readonly Vocabulary[]) => void;
    }
);

const VocabularySelect: React.FC<VocabularySelectProps> = (props) => {
  const { value, multi = false } = props;
  const onChange = (selected: Vocabulary | readonly Vocabulary[]) => {
    if (props.multi) {
      props.onChange(selected as readonly Vocabulary[]);
    } else {
      props.onChange(selected as Vocabulary);
    }
  };
  const vocabularies = useSelector((state: TermItState) => state.vocabularies);
  const dispatch: ThunkDispatch = useDispatch();
  React.useEffect(() => {
    dispatch(loadVocabulariesIfNotLoaded());
  }, [dispatch, vocabularies]);
  const { i18n, locale } = useI18n();

  return (
    <FormGroup id={props.id}>
      {props.label != null && <div className="mb-2">{props.label}</div>}
      <IntelligentTreeSelect
        className="w-100"
        classNamePrefix="react-select"
        options={Object.values(vocabularies || {})}
        value={value}
        onChange={onChange}
        valueKey="iri"
        getOptionLabel={(option: Vocabulary) =>
          getLocalized(option.label, getShortLocale(locale))
        }
        multi={multi}
        isClearable={false}
        renderAsTree={false}
        simpleTreeData={true}
        maxHeight={200}
        placeholder={i18n("vocabulary.select-vocabulary")}
        noResultsText={i18n("search.no-results")}
        loadingText={i18n("select.loading")}
      />
    </FormGroup>
  );
};

export default VocabularySelect;
