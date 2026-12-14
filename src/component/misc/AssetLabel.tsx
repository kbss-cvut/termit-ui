import * as React from "react";
import { useDispatch } from "react-redux";
import { ThunkDispatch, useAppSelector } from "../../util/Types";
import { getLabel } from "../../action/AsyncActions";
import Namespaces from "../../util/Namespaces";
import Utils from "../../util/Utils";

interface AssetLabelProps {
  iri: string;
  shrinkFullIri?: boolean;
}

/**
 * Retrieves and renders label (RDFS:label) of an asset with the specified IRI.
 *
 * If the label cannot be retrieved, the IRI is returned instead.
 *
 * Note that the value is returned directly, not wrapped in any component, so the parent component should provide a
 * suitable container (span, div, etc.).
 */
export const AssetLabel = ({ iri, shrinkFullIri = false }: AssetLabelProps) => {
  const dispatch: ThunkDispatch = useDispatch();
  const language = useAppSelector((state) => state.intl.locale);
  const [label, setLabel] = React.useState<string>();

  React.useEffect(() => {
    dispatch(getLabel(iri)).then(setLabel);
    // When the language changes, the label needs to be updated.
  }, [iri, language, dispatch]);

  const prefixedIri = Namespaces.getPrefixedOrDefault(iri);
  return (
    <span>
      {label ||
        (shrinkFullIri ? Utils.shrinkFullIri(prefixedIri) : prefixedIri)}
    </span>
  );
};

export default AssetLabel;
