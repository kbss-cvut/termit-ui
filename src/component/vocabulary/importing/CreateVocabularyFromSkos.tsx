import React, { useState } from "react";
import { Alert, Card, CardBody, Label } from "reactstrap";
import { useI18n } from "../../hook/useI18n";
import PromiseTrackingMask from "../../misc/PromiseTrackingMask";
import ImportVocabularyForm from "./ImportVocabularyForm";
import Routing from "../../../util/Routing";
import Routes from "../../../util/Routes";
import { ThunkDispatch } from "../../../util/Types";
import { useDispatch } from "react-redux";
import { trackPromise } from "react-promise-tracker";
import { importSkosAsNewVocabulary } from "../../../action/AsyncImportActions";
import IdentifierResolver from "../../../util/IdentifierResolver";
import ValidationResult from "../../../model/ValidationResult";
import { ImportViolationsReport } from "./ImportViolationsReport";

const CreateVocabularyFromSkos: React.FC = () => {
  const { i18n } = useI18n();
  const dispatch: ThunkDispatch = useDispatch();
  const [violations, setViolations] = useState<ValidationResult[]>();
  const importSkos = (file: File, rename: boolean) => {
    setViolations(undefined);
    return trackPromise(
      dispatch(importSkosAsNewVocabulary(file, rename)),
      "import-vocabulary"
    ).then(
      (location?: string) => {
        if (location) {
          Routing.transitionTo(
            Routes.vocabularySummary,
            IdentifierResolver.routingOptionsFromLocation(location)
          );
        }
      },
      (error: unknown) => {
        if (Array.isArray(error)) {
          setViolations(error);
        }
      }
    );
  };

  return (
    <Card id="vocabulary-import" className="mb-3">
      <CardBody>
        <PromiseTrackingMask area="import-vocabulary" />
        <Label className="attribute-label mb-2">
          {i18n("vocabulary.import.dialog.message")}
        </Label>
        <ImportVocabularyForm
          propKeyPrefix="vocabulary.import"
          onCreate={importSkos}
          onCancel={() => Routing.transitionTo(Routes.vocabularies)}
          allowRename={true}
        />
        {violations && (
          <div className="mt-3">
            <Alert color="danger">
              {i18n("vocabulary.import.error.validation")}
            </Alert>
            <ImportViolationsReport violations={violations} />
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default CreateVocabularyFromSkos;
