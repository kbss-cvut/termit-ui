import React, { useRef, useState } from "react";
import { Alert, Modal, ModalBody, ModalHeader } from "reactstrap";
import { useI18n } from "../../hook/useI18n";
import PromiseTrackingMask from "../../misc/PromiseTrackingMask";
import { trackPromise } from "react-promise-tracker";
import { FormattedMessage } from "react-intl";
import ImportVocabularyDialog from "./ImportVocabularyDialog";
import { useDispatch, useSelector } from "react-redux";
import { ThunkDispatch } from "../../../util/Types";
import { downloadExcelTemplate } from "../../../action/AsyncImportActions";
import TermItState from "../../../model/TermItState";
import Tabs from "../../misc/Tabs";
import { ImportTranslationsDialog } from "./ImportTranslationsDialog";
import Utils from "../../../util/Utils";
import ValidationResult from "../../../model/ValidationResult";
import { ImportViolationsReport } from "./ImportViolationsReport";

interface LoadVocabularyFromFileProps {
  showDialog: boolean;
  onImport: (file: File, translationsOnly: boolean) => Promise<any>;
  closeDialog: () => void;
}

export const LoadVocabularyFromFile: React.FC<LoadVocabularyFromFileProps> = ({
  showDialog,
  closeDialog,
  onImport,
}) => {
  const { i18n } = useI18n();
  const dispatch: ThunkDispatch = useDispatch();
  const [selectedTab, setSelectedTab] = useState<string>(
    "vocabulary.summary.import.dialog.tab.replaceContent"
  );
  const [failure, setFailure] = useState<{ violations?: ValidationResult[] }>();
  const importAttempt = useRef(0);
  const onClose = () => {
    importAttempt.current++;
    closeDialog();
    setSelectedTab("vocabulary.summary.import.dialog.tab.replaceContent");
    setFailure(undefined);
  };
  const submitImport = (file: File, translationsOnly: boolean) => {
    const attempt = ++importAttempt.current;
    return trackPromise(
      onImport(file, translationsOnly),
      "vocabulary-import"
    ).then(
      () => {
        if (attempt === importAttempt.current) {
          onClose();
        }
      },
      (error: unknown) => {
        if (attempt === importAttempt.current) {
          setFailure({ violations: Array.isArray(error) ? error : undefined });
        }
      }
    );
  };
  const downloadTemplate = () => {
    dispatch(downloadExcelTemplate());
  };
  const downloadTranslationsTemplate = () => {
    dispatch(downloadExcelTemplate(true));
  };
  const vocabularyNotEmpty =
    (useSelector((state: TermItState) => state.vocabulary.termCount) || 0) > 0;

  return (
    <Modal
      isOpen={showDialog}
      toggle={onClose}
      size={failure ? "lg" : undefined}
    >
      <ModalHeader toggle={failure ? onClose : undefined}>
        {i18n(
          failure
            ? "vocabulary.import.error.message"
            : "vocabulary.summary.import.dialog.title"
        )}
      </ModalHeader>
      {failure ? (
        failure.violations && (
          <ModalBody>
            <ImportViolationsReport violations={failure.violations} />
          </ModalBody>
        )
      ) : (
        <ModalBody>
          <PromiseTrackingMask area="vocabulary-import" />
          <Tabs
            activeTabLabelKey={selectedTab}
            contentClassName="mt-3"
            tabs={{
              "vocabulary.summary.import.dialog.tab.replaceContent": (
                <>
                  <div className="mb-1">
                    <FormattedMessage id="vocabulary.summary.import.dialog.label" />
                  </div>
                  <ul>
                    <li>
                      <FormattedMessage id="vocabulary.summary.import.dialog.skosImport" />
                    </li>
                    <li>
                      <FormattedMessage
                        id="vocabulary.summary.import.dialog.excelImport"
                        values={{
                          a: (chunks: any) => (
                            <span
                              role="button"
                              className="bold btn-link link-like"
                              onClick={downloadTemplate}
                              tabIndex={0}
                              onKeyDown={Utils.handleKeyActivate(
                                downloadTemplate
                              )}
                              title={i18n(
                                "vocabulary.summary.import.excel.template.tooltip"
                              )}
                            >
                              {chunks}
                            </span>
                          ),
                        }}
                      />
                    </li>
                  </ul>
                  {vocabularyNotEmpty && (
                    <Alert color="warning">
                      <FormattedMessage id="vocabulary.summary.import.nonEmpty.warning" />
                    </Alert>
                  )}
                  <ImportVocabularyDialog
                    propKeyPrefix="vocabulary.summary.import"
                    onCreate={(file) => submitImport(file, false)}
                    onCancel={onClose}
                    allowRename={false}
                  />
                </>
              ),
              "vocabulary.summary.import.dialog.tab.translations": (
                <ImportTranslationsDialog
                  onSubmit={(file) => submitImport(file, true)}
                  onCancel={onClose}
                  onDownloadTemplate={downloadTranslationsTemplate}
                />
              ),
            }}
            changeTab={setSelectedTab as (t: string) => void}
          />
        </ModalBody>
      )}
    </Modal>
  );
};

export default LoadVocabularyFromFile;
