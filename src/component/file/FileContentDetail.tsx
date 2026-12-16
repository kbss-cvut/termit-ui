import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import TermItState from "../../model/TermItState";
import {
  loadFileContent,
  loadVocabulary,
  saveFileContent,
} from "../../action/AsyncActions";
import { IRI } from "../../util/VocabularyUtils";
import { ThunkDispatch } from "../../util/Types";
import Annotator from "../annotator/Annotator";
import {
  clearFileContent,
  consumeNotification,
} from "../../action/SyncActions";
import { TextQuoteSelector } from "../../model/TermOccurrence";
import Mask from "../misc/Mask";
import NotificationType from "../../model/NotificationType";
import { loadAllTerms } from "../../action/AsyncAnnotatorActions";
import PromiseTrackingMask from "../misc/PromiseTrackingMask";
import { trackPromise } from "react-promise-tracker";
import ResourceSaveReason from "../annotator/ResourceSaveReason";
import { useI18n } from "../hook/useI18n";

interface FileContentDetailProps {
  iri: IRI;
  vocabularyIri: IRI;
  scrollTo?: TextQuoteSelector; // Selector of an annotation to scroll to (and highlight) after rendering
  annotationLanguage?: string;
}

function iriToString(iri?: IRI): string | null {
  return iri ? iri.namespace + iri.fragment : null;
}

export const FileContentDetail: React.FC<FileContentDetailProps> = ({
  iri,
  vocabularyIri,
  scrollTo,
  annotationLanguage,
}) => {
  const { i18n } = useI18n();
  const dispatch: ThunkDispatch = useDispatch();
  const fileContent = useSelector((state: TermItState) => state.fileContent);
  const notifications = useSelector(
    (state: TermItState) => state.notifications
  );
  const [fileContentId, setFileContentId] = React.useState(1);

  const iriString = iriToString(iri);
  const vocabularyIriString = iriToString(vocabularyIri);

  const loadFileContentData = React.useCallback((): void => {
    dispatch(
      loadFileContent({
        fragment: iri.fragment,
        namespace: iri.namespace,
      })
    );
  }, [dispatch, iri.fragment, iri.namespace]);

  const initializeTermFetching = React.useCallback((): void => {
    trackPromise(dispatch(loadAllTerms(vocabularyIri, true)), "annotator");
  }, [dispatch, vocabularyIri]);

  React.useEffect(() => {
    loadFileContentData();
    initializeTermFetching();
    dispatch(loadVocabulary(vocabularyIri));
  }, [
    dispatch,
    iriString,
    vocabularyIriString,
    loadFileContentData,
    initializeTermFetching,
    vocabularyIri,
  ]);

  React.useEffect(() => {
    const analysisFinishedNotification = notifications.find(
      (n) => n.source.type === NotificationType.TEXT_ANALYSIS_FINISHED
    );
    if (analysisFinishedNotification) {
      dispatch(consumeNotification(analysisFinishedNotification));
      loadFileContentData();
      initializeTermFetching();
    }
  }, [dispatch, notifications, loadFileContentData, initializeTermFetching]);

  React.useEffect(() => {
    setFileContentId((id) => id + 1);
  }, [fileContent]);

  React.useEffect(() => {
    return () => {
      dispatch(clearFileContent());
    };
  }, [dispatch]);

  const onUpdate = (newFileContent: string, reason: ResourceSaveReason) => {
    return trackPromise(
      dispatch(
        saveFileContent(
          {
            fragment: iri.fragment,
            namespace: iri.namespace,
          },
          newFileContent,
          reason
        )
      ).then(() => undefined),
      "annotator"
    );
  };

  if (!fileContent) {
    return <Mask text={i18n("annotator.content.loading")} />;
  }
  return (
    <>
      <PromiseTrackingMask area="annotator" coverViewport={true} />
      <Annotator
        key={fileContentId}
        fileIri={iri}
        vocabularyIri={vocabularyIri}
        initialHtml={fileContent}
        scrollTo={scrollTo}
        onUpdate={onUpdate}
        annotationLanguage={annotationLanguage}
      />
    </>
  );
};

export default FileContentDetail;
