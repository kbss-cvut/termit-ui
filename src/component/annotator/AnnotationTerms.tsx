import * as React from "react";
import { Button, FormGroup, FormText, Label } from "reactstrap";
import "intelligent-tree-select/styles.css";
import { useDispatch, useSelector } from "react-redux";
import TermItState from "../../model/TermItState";
import { selectVocabularyTerm } from "../../action/SyncActions";
import Term, { TermData } from "../../model/Term";
import { ThunkDispatch } from "../../util/Types";
import { GoPlus } from "react-icons/go";
import IfVocabularyActionAuthorized from "../vocabulary/authorization/IfVocabularyActionAuthorized";
import AccessLevel from "../../model/acl/AccessLevel";
import AnnotatorTermsSelector from "./AnnotatorTermsSelector";
import { useI18n } from "../hook/useI18n";

interface AnnotationTermsProps {
  canCreateTerm?: boolean;
  onChange: (term: Term | null) => void;
  selectedTerm: Term | null;
  onCreateTerm?: () => void;
}

export const AnnotationTerms: React.FC<AnnotationTermsProps> = ({
  canCreateTerm = true,
  onChange,
  selectedTerm,
  onCreateTerm,
}) => {
  const { i18n } = useI18n();
  const dispatch: ThunkDispatch = useDispatch();
  const vocabulary = useSelector((state: TermItState) => state.vocabulary);

  React.useEffect(() => {
    return () => {
      dispatch(selectVocabularyTerm(null));
    };
  }, [dispatch]);

  const handleChange = (term: TermData | null) => {
    if (term === null) {
      dispatch(selectVocabularyTerm(term));
      onChange(null);
    } else {
      // The tree component adds depth and expanded attributes to the options when rendering,
      // We need to get rid of them before working with the term
      // We are creating a defensive copy of the term so that the rest of the application and the tree component
      // have their own versions
      const cloneData = Object.assign({}, term);
      // @ts-ignore
      delete cloneData.expanded;
      // @ts-ignore
      delete cloneData.depth;
      const clone = new Term(cloneData);
      dispatch(selectVocabularyTerm(clone));
      onChange(clone);
    }
  };

  return (
    <IfVocabularyActionAuthorized
      vocabulary={vocabulary}
      requiredAccessLevel={AccessLevel.WRITE}
      unauthorized={<p>{i18n("annotator.unknown.unauthorized")}</p>}
    >
      <FormGroup>
        <div className="align-items-center d-flex mb-2">
          <div className="flex-grow-1">
            <Label className="attribute-label mb-0">
              {i18n("type.term") + ":"}
            </Label>
          </div>
          {canCreateTerm && (
            <Button
              key="annotator.createTerm"
              color="primary"
              title={i18n("glossary.createTerm.tooltip")}
              size="sm"
              onClick={onCreateTerm}
              className="float-right"
            >
              <GoPlus className="mr-1" />
              {i18n("annotator.createTerm.button")}
            </Button>
          )}
        </div>
        <AnnotatorTermsSelector onChange={handleChange} term={selectedTerm} />
        <FormText>{i18n("annotation.term.select.placeholder")}</FormText>
      </FormGroup>
    </IfVocabularyActionAuthorized>
  );
};

export default AnnotationTerms;
