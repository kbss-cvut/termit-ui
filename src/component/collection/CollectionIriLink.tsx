import * as React from "react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { loadSkosCollection } from "../../action/AsyncCollectionActions";
import { SkosCollectionData } from "../../model/Collection";
import Routing from "../../util/Routing";
import Routes from "../../util/Routes";
import { ThunkDispatch } from "../../util/Types";
import VocabularyUtils from "../../util/VocabularyUtils";
import { useI18n } from "../hook/useI18n";
import AssetIriLink from "../misc/AssetIriLink";
import OutgoingLink from "../misc/OutgoingLink";

interface CollectionIriLinkProps {
  iri: string;
  id?: string;
}

export const CollectionIriLink: React.FC<CollectionIriLinkProps> = ({
  iri,
  id,
}) => {
  const { i18n } = useI18n();
  const dispatch: ThunkDispatch = useDispatch();
  const [collection, setCollection] = useState<SkosCollectionData | null>(null);
  useEffect(() => {
    let active = true;
    setCollection(null);
    dispatch(loadSkosCollection(VocabularyUtils.create(iri))).then((result) => {
      if (active && "payload" in result) {
        setCollection(result.payload);
      }
    });
    return () => {
      active = false;
    };
  }, [dispatch, iri]);

  if (!collection || collection.iri !== iri) {
    return <OutgoingLink iri={iri} label={iri} />;
  }
  const path = Routing.getTransitionPath(
    Routes.vocabularyCollectionDetail,
    Routing.makeCollectionDetailParams(collection)
  );
  return (
    <AssetIriLink
      id={id}
      assetIri={iri}
      path={path}
      tooltip={i18n("asset.link.tooltip")}
    />
  );
};
