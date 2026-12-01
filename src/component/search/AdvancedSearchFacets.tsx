import React from "react";
import { Button, Card, CardBody, Col, Collapse, Row } from "reactstrap";
import { useI18n } from "../hook/useI18n";
import VocabularyUtils from "../../util/VocabularyUtils";
import SearchParam, { MatchType } from "../../model/search/SearchParam";
import { RdfProperty } from "../../model/RdfsResource";
import { getLocalized } from "../../model/MultilingualString";
import TextFacet from "./facet/TextFacet";
import TermTypeFacet from "./facet/TermTypeFacet";
import VocabularyFacet from "./facet/VocabularyFacet";
import TermStateFacet from "./facet/TermStateFacet";
import FacetToggle from "./facet/FacetToggle";
import { TermSelectorFacet } from "./facet/TermSelectorFacet";
import { CustomAttributeFacets } from "./facet/CustomAttributeFacets";
import "./AdvancedSearch.scss";

export const FACET_KEYS = [
  "vocabulary",
  "type",
  "state",
  "notation",
  "example",
  "relationshipAnnotation",
] as const;
export type FacetKey = (typeof FACET_KEYS)[number];
export const FACET_PARAM_MAP: Record<FacetKey, string> = {
  vocabulary: VocabularyUtils.SKOS_IN_SCHEME,
  type: VocabularyUtils.RDF_TYPE,
  state: VocabularyUtils.HAS_TERM_STATE,
  notation: VocabularyUtils.SKOS_NOTATION,
  example: VocabularyUtils.SKOS_EXAMPLE,
  relationshipAnnotation: VocabularyUtils.AS_RELATIONSHIP,
};
export const FACET_PROPERTY_MAP: Record<
  FacetKey,
  { property: RdfProperty; matchType?: MatchType }
> = {
  vocabulary: {
    property: new RdfProperty({
      iri: VocabularyUtils.SKOS_IN_SCHEME,
      range: { iri: VocabularyUtils.VOCABULARY },
    }),
  },
  type: {
    property: new RdfProperty({
      iri: VocabularyUtils.RDF_TYPE,
      range: { iri: VocabularyUtils.RDFS_RESOURCE },
    }),
  },
  state: {
    property: new RdfProperty({
      iri: VocabularyUtils.HAS_TERM_STATE,
      range: { iri: VocabularyUtils.RDFS_RESOURCE },
    }),
  },
  notation: {
    property: new RdfProperty({
      iri: VocabularyUtils.SKOS_NOTATION,
      range: { iri: VocabularyUtils.XSD_STRING },
    }),
    matchType: MatchType.EXACT_MATCH,
  },
  example: {
    property: new RdfProperty({
      iri: VocabularyUtils.SKOS_EXAMPLE,
      range: { iri: VocabularyUtils.XSD_STRING },
    }),
  },
  relationshipAnnotation: {
    property: new RdfProperty({
      iri: VocabularyUtils.AS_RELATIONSHIP,
      range: { iri: VocabularyUtils.TERM },
    }),
  },
};

export function isFacetActive(
  key: FacetKey,
  facetParams: { [key: string]: SearchParam }
): boolean {
  return !!facetParams[FACET_PARAM_MAP[key]];
}

interface AdvancedSearchFacetsProps {
  isOpen: boolean;
  facetParams: { [key: string]: SearchParam };
  termAttributes: RdfProperty[];
  shortLocale: string;
  onFacetChange: (value: SearchParam, debounce?: boolean) => void;
  toggleFacet: (key: FacetKey) => void;
  onCustomAttributeToggle: (att: RdfProperty) => void;
  onReset: () => void;
}

const AdvancedSearchFacets: React.FC<AdvancedSearchFacetsProps> = ({
  isOpen,
  facetParams,
  termAttributes,
  shortLocale,
  onFacetChange,
  toggleFacet,
  onCustomAttributeToggle,
  onReset,
}) => {
  const { i18n } = useI18n();

  return (
    <Collapse isOpen={isOpen}>
      <Card className="mb-3">
        <CardBody>
          {/* Facet toggle buttons */}
          <Row className="mb-3">
            <Col xs={12} className="d-flex align-items-start flex-wrap">
              <FacetToggle
                active={isFacetActive("vocabulary", facetParams)}
                label={i18n("type.vocabulary")}
                onClick={() => toggleFacet("vocabulary")}
              />
              <FacetToggle
                active={isFacetActive("type", facetParams)}
                label={i18n("term.metadata.types")}
                onClick={() => toggleFacet("type")}
              />
              <FacetToggle
                active={isFacetActive("state", facetParams)}
                label={i18n("term.metadata.status")}
                onClick={() => toggleFacet("state")}
              />
              <FacetToggle
                active={isFacetActive("notation", facetParams)}
                label={i18n("term.metadata.notation.label")}
                onClick={() => toggleFacet("notation")}
              />
              <FacetToggle
                active={isFacetActive("example", facetParams)}
                label={i18n("term.metadata.example.label")}
                onClick={() => toggleFacet("example")}
              />
              <FacetToggle
                active={isFacetActive("relationshipAnnotation", facetParams)}
                label={i18n("search.faceted.relationshipAnnotation")}
                onClick={() => toggleFacet("relationshipAnnotation")}
              />
              <Button
                color="link"
                size="sm"
                style={{ marginLeft: "auto" }}
                onClick={onReset}
              >
                {i18n("search.advanced.reset")}
              </Button>
              <div className="w-100" />
              {termAttributes.map((att) => {
                const active = !!facetParams[att.iri];
                const label = getLocalized(att.label, shortLocale);
                return (
                  <FacetToggle
                    key={att.iri}
                    active={active}
                    label={label}
                    onClick={() => onCustomAttributeToggle(att)}
                  />
                );
              })}
            </Col>
          </Row>

          {/* Facet widgets */}
          <Row className="align-items-end">
            {isFacetActive("vocabulary", facetParams) && (
              <Col xl={4} md={6} xs={12} className="mb-3">
                <VocabularyFacet
                  value={facetParams[FACET_PARAM_MAP.vocabulary]}
                  onChange={onFacetChange}
                />
              </Col>
            )}
            {isFacetActive("type", facetParams) && (
              <Col xl={4} md={6} xs={12} className="mb-3">
                <TermTypeFacet
                  value={facetParams[FACET_PARAM_MAP.type]}
                  onChange={onFacetChange}
                />
              </Col>
            )}
            {isFacetActive("state", facetParams) && (
              <Col xl={4} md={6} xs={12} className="mb-3">
                <TermStateFacet
                  value={facetParams[FACET_PARAM_MAP.state]}
                  onChange={onFacetChange}
                />
              </Col>
            )}
            {isFacetActive("notation", facetParams) && (
              <Col xl={4} md={6} xs={12} className="mb-3">
                <TextFacet
                  id="faceted-search-notation"
                  label={i18n("term.metadata.notation.label")}
                  value={facetParams[FACET_PARAM_MAP.notation]}
                  onChange={onFacetChange}
                />
              </Col>
            )}
            {isFacetActive("example", facetParams) && (
              <Col xl={4} md={6} xs={12} className="mb-3">
                <TextFacet
                  id="faceted-search-examples"
                  label={i18n("term.metadata.example.label")}
                  value={facetParams[FACET_PARAM_MAP.example]}
                  onChange={onFacetChange}
                />
              </Col>
            )}
            {isFacetActive("relationshipAnnotation", facetParams) && (
              <Col xl={4} md={6} xs={12} className="mb-3">
                <TermSelectorFacet
                  id="faceted-search-relationship-annotation"
                  label={i18n("search.faceted.relationshipAnnotation")}
                  value={facetParams[FACET_PARAM_MAP.relationshipAnnotation]}
                  onChange={onFacetChange}
                />
              </Col>
            )}
            <CustomAttributeFacets
              values={facetParams}
              onChange={onFacetChange}
              allowedIris={Object.keys(facetParams)}
              xl={4}
              md={6}
              xs={12}
            />
          </Row>
        </CardBody>
      </Card>
    </Collapse>
  );
};

export default AdvancedSearchFacets;
