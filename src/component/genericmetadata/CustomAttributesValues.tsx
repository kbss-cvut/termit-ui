import React from "react";
import { useI18n } from "../hook/useI18n";
import { useDispatch, useSelector } from "react-redux";
import TermItState from "../../model/TermItState";
// @ts-ignore
import { Badge, Col, Label, List, Row } from "reactstrap";
import Utils from "../../util/Utils";
import {
  getLocalized,
  getLocalizedPlural,
  MultilingualString,
  PluralMultilingualString,
} from "../../model/MultilingualString";
import { getShortLocale } from "../../util/IntlUtil";
import { CustomAttribute, RdfProperty } from "../../model/RdfsResource";
import {
  HasUnmappedProperties,
  PropertyValueType,
  stringifyPropertyValue,
} from "../../model/WithUnmappedProperties";
import VocabularyUtils from "../../util/VocabularyUtils";
import TermIriLink from "../term/TermIriLink";
import { ThunkDispatch } from "../../util/Types";
import { getCustomAttributes } from "../../action/AsyncCustomizationActions";
import OutgoingLink from "../misc/OutgoingLink";
import { RelationshipAnnotationButton } from "../term/relationship-annotation/RelationshipAnnotationButton";
import { HasIdentifier } from "../../model/Asset";
import VocabularyIriLink from "../vocabulary/VocabularyIriLink";
import { CollectionIriLink } from "../collection/CollectionIriLink";

export const CustomAttributesValues: React.FC<{
  asset: HasUnmappedProperties & HasIdentifier & { label: MultilingualString };
  language: string;
}> = ({ asset, language }) => {
  const { locale } = useI18n();
  const uiLang = getShortLocale(locale);
  const customAttributes = useSelector(
    (state: TermItState) => state.customAttributes
  );
  const dispatch: ThunkDispatch = useDispatch();
  React.useEffect(() => {
    dispatch(getCustomAttributes());
  }, [dispatch]);

  return (
    <>
      {customAttributes
        .filter((att) => asset.unmappedProperties.has(att.iri))
        .map((att) => {
          const values = Utils.sanitizeArray<
            PropertyValueType | PluralMultilingualString
          >(asset.unmappedProperties.get(att.iri));
          return (
            <Row key={Utils.hashCode(att.iri)}>
              <Col xl={2} md={4}>
                <Label
                  className="attribute-label mb-3"
                  title={getLocalized(att.comment, uiLang)}
                >
                  {getLocalized(att.label, uiLang)}
                </Label>
              </Col>
              <Col xl={10} md={8}>
                {values.length === 1 ? (
                  renderValue(att, values[0], asset, uiLang, language)
                ) : (
                  <List type="unstyled" className="mb-3">
                    {values.map((val) => (
                      <li key={stringifyPropertyValue(val)}>
                        {renderValue(att, val, asset, uiLang, language)}
                      </li>
                    ))}
                  </List>
                )}
              </Col>
            </Row>
          );
        })}
    </>
  );
};

function renderValue(
  att: CustomAttribute,
  val: PropertyValueType | PluralMultilingualString,
  asset: HasUnmappedProperties &
    HasIdentifier & {
      label: MultilingualString;
    },
  uiLang: string,
  selectedLang: string
) {
  return (
    <>
      <CustomAttributeValue
        attribute={att}
        value={val}
        language={selectedLang}
      />
      {(val as any).iri && (
        <RelationshipAnnotationButton
          relationship={{
            subject: asset,
            predicate: att.iri,
            predicateLabel: getLocalized(att.label, uiLang),
            object: val as HasIdentifier & {
              label: MultilingualString;
            },
          }}
          language={selectedLang}
        />
      )}
    </>
  );
}

export const CustomAttributeValue: React.FC<{
  attribute: RdfProperty;
  value: PropertyValueType | PluralMultilingualString;
  language: string;
}> = ({ attribute, value, language }) => {
  const { i18n } = useI18n();
  const strValue = stringifyPropertyValue(value as PropertyValueType);
  switch (attribute.rangeIri) {
    case VocabularyUtils.TERM:
      return <TermIriLink iri={strValue} showVocabularyBadge={true} />;
    case VocabularyUtils.VOCABULARY:
      return <VocabularyIriLink iri={strValue} />;
    case VocabularyUtils.SKOS_COLLECTION:
      return <CollectionIriLink iri={strValue} />;
    case VocabularyUtils.XSD_BOOLEAN:
      return (
        <Badge
          color={strValue === "true" ? "success" : "dark"}
          pill={true}
          className="align-text-top"
        >
          {i18n("boolean." + strValue)}
        </Badge>
      );
    case VocabularyUtils.RDF_LANGSTRING:
      const values = getLocalizedPlural(
        value as PluralMultilingualString,
        language
      );
      if (values.length === 1) {
        return <>{values[0]}</>;
      } else {
        return (
          <List type="unstyled" className="mb-3">
            {values.map((value, index) => (
              <li key={index}>{value}</li>
            ))}
          </List>
        );
      }
    default:
      return (
        <>
          {Utils.isLink(strValue) ? (
            <OutgoingLink label={strValue} iri={strValue} />
          ) : (
            strValue
          )}
        </>
      );
  }
};
