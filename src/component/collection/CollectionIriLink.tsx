import * as React from "react";
import { useSelector } from "react-redux";
import TermItState from "../../model/TermItState";
import Routing from "../../util/Routing";
import Routes from "../../util/Routes";
import { useI18n } from "../hook/useI18n";
import AssetIriLink from "../misc/AssetIriLink";

interface CollectionIriLinkProps {
  iri: string;
  id?: string;
}

export const CollectionIriLink: React.FC<CollectionIriLinkProps> = ({
  iri,
  id,
}) => {
  const { i18n } = useI18n();
  const vocabulary = useSelector((state: TermItState) => state.vocabulary);
  const path = Routing.getTransitionPath(
    Routes.vocabularyCollectionDetail,
    Routing.makeCollectionDetailParams({ iri, vocabulary })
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
