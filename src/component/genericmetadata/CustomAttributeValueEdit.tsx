import React from "react";
import { RdfProperty } from "../../model/RdfsResource";
import {
  extractPropertyValue,
  PropertyValuesType,
  PropertyValueType,
} from "../../model/WithUnmappedProperties";
import { useI18n } from "../hook/useI18n";
import VocabularyUtils from "../../util/VocabularyUtils";
import {
  getLocalized,
  PluralMultilingualString,
} from "../../model/MultilingualString";
import { getShortLocale } from "../../util/IntlUtil";
import ValueListEdit from "../misc/ValueListEdit";
import { TermSelector } from "../term/TermSelector";
import Term from "src/model/Term";
import { Label } from "reactstrap";
import HelpIcon from "../misc/HelpIcon";
import Utils from "../../util/Utils";
import { OptionalBooleanSelect } from "./OptionalBooleanSelect";
import VocabularySelect from "../vocabulary/VocabularySelect";
import Vocabulary from "../../model/Vocabulary";

export const CustomAttributeValueEdit: React.FC<{
  attribute: RdfProperty;
  values: PropertyValuesType;
  onChange: (attribute: RdfProperty, values: PropertyValuesType) => void;
  language: string;
}> = ({ attribute, values, onChange, language }) => {
  const { locale } = useI18n();
  const lang = getShortLocale(locale);
  const onMultilingualChange = (newList: string[]) => {
    const newValues = Array.isArray(values)
      ? { ...(values as PluralMultilingualString[])[0] }
      : { ...(values as PluralMultilingualString) };
    newValues[language] = newList;
    onChange(attribute, newValues);
  };

  if (attribute.rangeIri === VocabularyUtils.XSD_BOOLEAN) {
    const valuesArr = Utils.sanitizeArray(values as PropertyValueType[]);
    const checked =
      valuesArr.length > 0
        ? Boolean(extractPropertyValue(valuesArr[0])).toString()
        : VocabularyUtils.RDF_NIL;
    return (
      <OptionalBooleanSelect
        value={checked}
        label={getLocalized(attribute.label, lang)}
        helpText={getLocalized(attribute.comment, lang)}
        className="relative ml-0"
        onChange={(value) => {
          if (value == VocabularyUtils.RDF_NIL) {
            onChange(attribute, []);
          } else {
            onChange(attribute, [value]);
          }
        }}
      />
    );
  }
  if (attribute.rangeIri === VocabularyUtils.XSD_INT) {
    return (
      <div className="form-group">
        <ValueListEdit<number>
          type="number"
          onChange={(newList) => onChange(attribute, newList)}
          list={
            Utils.sanitizeArray(values as PropertyValueType[]).map((v) =>
              extractPropertyValue(v)
            ) as number[]
          }
          label={getLocalized(attribute.label, lang)}
          helpText={getLocalized(attribute.comment, lang)}
        />
      </div>
    );
  }
  if (attribute.rangeIri === VocabularyUtils.TERM) {
    return (
      <TermSelector
        value={
          Utils.sanitizeArray(values as PropertyValueType[]).map((v) =>
            extractPropertyValue(v)
          ) as string[]
        }
        onChange={(sel: readonly Term[]) =>
          onChange(
            attribute,
            sel.map((t) => ({ iri: t.iri }))
          )
        }
        label={
          <Label className="attribute-label">
            {getLocalized(attribute.label, lang)}
            <HelpIcon
              id={`term-selector-${Utils.hashCode(attribute.iri)}`}
              text={getLocalized(attribute.comment, lang)}
            />
          </Label>
        }
      />
    );
  }
  if (attribute.rangeIri === VocabularyUtils.VOCABULARY) {
    return (
      <VocabularySelect
        value={
          Utils.sanitizeArray(values as PropertyValueType[]).map((v) =>
            extractPropertyValue(v)
          ) as string[]
        }
        onChange={(sel: readonly Vocabulary[]) =>
          onChange(
            attribute,
            sel.map((v) => ({ iri: v.iri }))
          )
        }
        label={
          <Label className="attribute-label">
            {getLocalized(attribute.label, lang)}
            <HelpIcon
              id={`vocabulary-selector-${Utils.hashCode(attribute.iri)}`}
              text={getLocalized(attribute.comment, lang)}
            />
          </Label>
        }
        multi={true}
      />
    );
  }
  if (attribute.rangeIri === VocabularyUtils.RDFS_RESOURCE) {
    return (
      <div className="form-group">
        <ValueListEdit
          onChange={(newList) =>
            onChange(
              attribute,
              newList.map((s) => ({ iri: s }))
            )
          }
          list={
            Utils.sanitizeArray(values as PropertyValueType[]).map((v) =>
              extractPropertyValue(v)
            ) as string[]
          }
          label={getLocalized(attribute.label, lang)}
          helpText={getLocalized(attribute.comment, lang)}
          validator={(s) => Utils.isUri(s)}
        />
      </div>
    );
  }
  if (attribute.rangeIri === VocabularyUtils.RDF_LANGSTRING) {
    const valueList = Array.isArray(values)
      ? (values as PluralMultilingualString[]).flatMap(
          (str) => str[language] || []
        )
      : Utils.sanitizeArray((values as PluralMultilingualString)[language]);
    return (
      <div className="form-group">
        <ValueListEdit
          onChange={onMultilingualChange}
          list={valueList}
          label={getLocalized(attribute.label, lang)}
          helpText={getLocalized(attribute.comment, lang)}
          multilingual={true}
        />
      </div>
    );
  }
  return (
    <div className="form-group">
      <ValueListEdit
        onChange={(newList) => onChange(attribute, newList)}
        list={Utils.sanitizeArray(values as string[])}
        label={getLocalized(attribute.label, lang)}
        helpText={getLocalized(attribute.comment, lang)}
      />
    </div>
  );
};
