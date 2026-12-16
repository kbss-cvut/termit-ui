import * as React from "react";
import { useLocation, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import VocabularyUtils, { IRI } from "../../util/VocabularyUtils";
import Utils from "../../util/Utils";
import ContentDetail from "../file/FileContentDetail";
import { ThunkDispatch } from "../../util/Types";
import {
  loadLatestTextAnalysisRecord,
  loadResource,
} from "../../action/AsyncActions";
import Resource, { EMPTY_RESOURCE } from "../../model/Resource";
import File from "../../model/File";
import TermItState from "../../model/TermItState";
import { TextAnalysisRecord } from "../../model/TextAnalysisRecord";
import { clearResource, popRoutingPayload } from "../../action/SyncActions";
import Routes from "../../util/Routes";
import { TextQuoteSelector } from "../../model/TermOccurrence";
import VocabularySelect from "../vocabulary/VocabularySelect";
import Vocabulary from "../../model/Vocabulary";
import { Card, CardBody, CardHeader } from "reactstrap";
import { useI18n } from "../hook/useI18n";

export const ResourceFileDetail: React.FC = () => {
  const { i18n } = useI18n();
  const dispatch: ThunkDispatch = useDispatch();
  const params = useParams<{ fileName: string }>();
  const location = useLocation();
  const resource = useSelector((state: TermItState) => state.selectedFile);
  const routeTransitionPayload = useSelector(
    (state: TermItState) => state.routeTransitionPayload
  );

  const fileName = params.fileName;
  const fileNamespace = Utils.extractQueryParam(
    location.search,
    "fileNamespace"
  );

  const getVocabularyIri = React.useCallback((): IRI | undefined => {
    if (Utils.getPrimaryAssetType(resource) !== VocabularyUtils.FILE) {
      return undefined;
    }
    const file = resource as File;
    return file.owner && file.owner.vocabulary
      ? VocabularyUtils.create(file.owner.vocabulary.iri!)
      : undefined;
  }, [resource]);

  const [vocabularyIri, setVocabularyIri] = React.useState<
    IRI | null | undefined
  >(getVocabularyIri);
  const [scrollToSelector] = React.useState<TextQuoteSelector | undefined>(() =>
    routeTransitionPayload[Routes.annotateFile.name]
      ? routeTransitionPayload[Routes.annotateFile.name].selector
      : undefined
  );
  const [annotationLanguage, setAnnotationLanguage] = React.useState<
    string | undefined
  >();

  const fileIri = React.useMemo<IRI>(
    () => VocabularyUtils.create(fileNamespace + fileName),
    [fileNamespace, fileName]
  );

  const fetchLatestTextAnalysisRecord = React.useCallback(() => {
    dispatch(loadLatestTextAnalysisRecord(fileIri)).then(
      (res: TextAnalysisRecord | null) => {
        if (res) {
          setVocabularyIri(VocabularyUtils.create(res.vocabularies[0].iri!));
          setAnnotationLanguage(res.language);
        } else {
          setVocabularyIri(null);
        }
      }
    );
  }, [dispatch, fileIri]);

  const firstRender = React.useRef(true);
  const mountSnapshot = React.useRef({ vocabularyIri, resource });
  React.useEffect(() => {
    dispatch(loadResource(fileIri));
    if (firstRender.current) {
      firstRender.current = false;
      if (
        !mountSnapshot.current.vocabularyIri &&
        Utils.getPrimaryAssetType(mountSnapshot.current.resource) ===
          VocabularyUtils.FILE
      ) {
        fetchLatestTextAnalysisRecord();
      }
      dispatch(popRoutingPayload(Routes.annotateFile));
    } else {
      setVocabularyIri(undefined);
    }
  }, [dispatch, fileIri, fetchLatestTextAnalysisRecord]);

  const previousResource = React.useRef<Resource | undefined>(undefined);
  React.useEffect(() => {
    const prev = previousResource.current;
    previousResource.current = resource;
    if (prev === undefined) {
      return;
    }
    if (
      resource &&
      resource !== EMPTY_RESOURCE &&
      (!prev || prev === EMPTY_RESOURCE || prev.iri !== resource.iri)
    ) {
      const vocIri = getVocabularyIri();
      if (vocIri) {
        setVocabularyIri(vocIri);
      } else {
        fetchLatestTextAnalysisRecord();
      }
    }
  }, [resource, getVocabularyIri, fetchLatestTextAnalysisRecord]);

  React.useEffect(() => {
    return () => {
      dispatch(clearResource());
    };
  }, [dispatch]);

  const onSelectVocabulary = (voc: Vocabulary | null) => {
    if (voc) {
      setVocabularyIri(VocabularyUtils.create(voc.iri));
    }
  };

  if (resource && resource !== EMPTY_RESOURCE) {
    if (vocabularyIri === undefined) {
      return null;
    }
    if (vocabularyIri === null) {
      return (
        <Card id="file-detail-no-vocabulary" className="w-50 mx-auto">
          <CardHeader>{i18n("file.annotate.selectVocabulary")}</CardHeader>
          <CardBody>
            <VocabularySelect onChange={onSelectVocabulary} value={null} />
          </CardBody>
        </Card>
      );
    }
    return (
      <ContentDetail
        iri={fileIri}
        scrollTo={scrollToSelector}
        vocabularyIri={vocabularyIri}
        annotationLanguage={annotationLanguage}
      />
    );
  }
  return null;
};

export default ResourceFileDetail;
