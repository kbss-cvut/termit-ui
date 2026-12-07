import * as React from "react";
import { injectIntl } from "react-intl";
import Vocabulary, { CONTEXT } from "../../model/Vocabulary";
import withI18n, { HasI18n } from "../hoc/withI18n";
import {
  Button,
  ButtonToolbar,
  Card,
  CardBody,
  Col,
  Form,
  Row,
} from "reactstrap";
import CustomInput from "../misc/CustomInput";
import UnmappedPropertiesEdit from "../genericmetadata/UnmappedPropertiesEdit";
import VocabularyUtils from "../../util/VocabularyUtils";
import { AssetData } from "../../model/Asset";
import MarkdownEditor from "../misc/MarkdownEditor";
import Constants from "../../util/Constants";
import Document from "../../model/Document";
import MultilingualString, {
  getLocalizedOrDefault,
  langString,
} from "../../model/MultilingualString";
import EditLanguageSelector from "../multilingual/EditLanguageSelector";
import cloneDeep from "lodash/cloneDeep";
import { getLanguageOptions } from "../../util/IntlUtil";
import Select from "../misc/Select";
import Message from "../../model/Message";
import MessageType from "../../model/MessageType";
import { ThunkDispatch } from "../../util/Types";
import { connect } from "react-redux";
import { publishMessage as publishMessageAction } from "../../action/SyncActions";
import { isVocabularyValid } from "./VocabularyValidationUtils";
import { PropertyValuesType } from "../../model/WithUnmappedProperties";
import VocabulariesReferenceListEdit from "./VocabulariesReferenceListEdit";
import {
  selectMultilingualCustomAttributeIris,
  selectVocabularyLanguages,
} from "../../store/StateSelectors";
import TermItState from "../../model/TermItState";
import { CustomAttribute } from "../../model/RdfsResource";

interface VocabularyEditProps extends HasI18n {
  vocabulary: Vocabulary;
  save: (vocabulary: Vocabulary) => void;
  cancel: () => void;
  saveDocument: (document: Document) => void;
  language: string;
  selectLanguage: (lang: string) => void;
  publishMessage: (message: Message) => void;

  customAttributes: CustomAttribute[];
}

interface VocabularyEditState {
  label: MultilingualString;
  comment: MultilingualString;
  importedVocabularies?: AssetData[];
  relatedVocabularies?: AssetData[];
  unmappedProperties: Map<string, PropertyValuesType>;
  documentLabel?: string;
  /**
   * Short locale code defined by iso-639-1
   * @see import("../../util/IntlUtil").getLanguageOptions()
   */
  primaryLanguage: string;
  preferredNamespacePrefix: string;
}

export class VocabularyEdit extends React.Component<
  VocabularyEditProps,
  VocabularyEditState
> {
  constructor(props: VocabularyEditProps) {
    super(props);
    this.state = {
      label: props.vocabulary.label,
      comment:
        props.vocabulary.comment !== undefined
          ? this.props.vocabulary.comment!
          : langString("", props.language),
      documentLabel: this.props.vocabulary.document?.label,
      importedVocabularies: this.props.vocabulary.importedVocabularies,
      relatedVocabularies: this.props.vocabulary.relatedVocabularies,
      primaryLanguage: props.vocabulary.primaryLanguage || this.props.language,
      preferredNamespacePrefix: props.vocabulary.preferredNamespacePrefix || "",
      unmappedProperties: this.props.vocabulary.unmappedProperties,
    };
  }

  public onLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const label = Object.assign({}, this.state.label);
    label[this.props.language] = e.currentTarget.value;
    this.setState({ label });
  };

  public onCommentChange = (value: string) => {
    const comment = Object.assign({}, this.state.comment);
    comment[this.props.language] = value;
    this.setState({ comment });
  };

  public onChange = (change: object) => {
    this.setState(change);
  };

  private onPropertiesChange = (
    newProperties: Map<string, PropertyValuesType>
  ) => {
    this.setState({ unmappedProperties: newProperties });
  };

  public removeTranslation = (
    lang: string,
    currentPrimaryLanguage: string = this.state.primaryLanguage
  ) => {
    if (lang === currentPrimaryLanguage) {
      this.props.publishMessage(
        new Message(
          {
            messageId:
              "asset.modify.error.cannotRemoveVocabularyPrimaryLanguage",
          },
          MessageType.ERROR
        )
      );
      this.props.selectLanguage(this.props.language);
      return;
    }
    const data = cloneDeep({
      label: this.state.label,
      comment: this.state.comment,
    });
    Vocabulary.removeTranslation(
      data,
      lang,
      selectMultilingualCustomAttributeIris(this.props)
    );
    this.setState({ ...data });
  };

  private onPrimaryLanguageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const primaryLanguage = e.currentTarget.value;
    // set the change in state
    this.onChange({ primaryLanguage });
    // check if this vocabulary has attributes in that language
    // if no, create and switch to it
    if (Vocabulary.getLanguages(this.state).indexOf(primaryLanguage) === -1) {
      this.props.selectLanguage(primaryLanguage);
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  private isInvalid() {
    return (
      !isVocabularyValid(this.state) ||
      this.state.documentLabel?.trim().length === 0
    );
  }

  public onSave = () => {
    if (this.isInvalid()) {
      return;
    }

    const modifiedDocument = Object.assign({}, this.props.vocabulary.document, {
      label: this.state.documentLabel?.trim(),
    });

    const newVocabulary = new Vocabulary(
      Object.assign({}, this.props.vocabulary, {
        label: this.state.label,
        comment: this.state.comment,
        importedVocabularies: this.state.importedVocabularies,
        relatedVocabularies: this.state.relatedVocabularies,
        primaryLanguage: this.state.primaryLanguage,
        preferredNamespacePrefix: this.state.preferredNamespacePrefix,
      })
    );
    newVocabulary.unmappedProperties = this.state.unmappedProperties;
    if (modifiedDocument.label !== this.props.vocabulary.document?.label)
      this.props.saveDocument(modifiedDocument);
    this.props.save(newVocabulary);
  };

  public render() {
    const i18n = this.props.i18n;
    const language = this.props.language;
    const languages = selectVocabularyLanguages(this.props, this.state);
    return (
      <>
        <EditLanguageSelector
          key="vocabulary-edit-language-selector"
          language={language}
          existingLanguages={languages}
          requiredLanguage={this.state.primaryLanguage}
          onSelect={this.props.selectLanguage}
          onRemove={this.removeTranslation}
        />
        <Card>
          <CardBody>
            <Form>
              <Row>
                <Col xs={12}>
                  <CustomInput
                    name="edit-vocabulary-iri"
                    label={i18n("asset.iri")}
                    value={this.props.vocabulary.iri}
                    disabled={true}
                  />
                </Col>
              </Row>
              <Row>
                <Col xs={12}>
                  <CustomInput
                    name="edit-vocabulary-label"
                    label={i18n("asset.label")}
                    value={getLocalizedOrDefault(
                      this.state.label,
                      "",
                      language
                    )}
                    onChange={this.onLabelChange}
                    hint={i18n("required")}
                  />
                </Col>
              </Row>
              <Row>
                <Col xs={12}>
                  <MarkdownEditor
                    name="edit-vocabulary-comment"
                    label={i18n("vocabulary.comment")}
                    value={getLocalizedOrDefault(
                      this.state.comment,
                      "",
                      language
                    )}
                    onChange={this.onCommentChange}
                    renderMarkdownHint={true}
                    maxHeight={Constants.MARKDOWN_EDITOR_HEIGHT}
                  />
                </Col>
              </Row>
              <Row>
                <Col xs={12}>
                  <Select
                    key="edit-vocabulary-language-selector"
                    label={i18n("vocabulary.primaryLanguage")}
                    value={this.state.primaryLanguage}
                    onChange={this.onPrimaryLanguageChange}
                    hint={i18n("required")}
                  >
                    {getLanguageOptions().map((l) => (
                      <option
                        key={
                          "edit-vocabulary-language-selector-option" + l.code
                        }
                        value={l.code}
                      >
                        {l.nativeName}
                      </option>
                    ))}
                  </Select>
                </Col>
              </Row>
              <VocabulariesReferenceListEdit
                vocabulary={this.props.vocabulary}
                selectedVocabularies={this.state.importedVocabularies}
                fieldKey="importedVocabularies"
                labelKey="vocabulary.detail.imports.edit"
                helpKey="vocabulary.detail.imports.help"
                onChange={this.onChange}
              />
              <VocabulariesReferenceListEdit
                vocabulary={this.props.vocabulary}
                selectedVocabularies={this.state.relatedVocabularies}
                fieldKey="relatedVocabularies"
                labelKey="vocabulary.detail.related"
                helpKey="vocabulary.detail.related.help"
                onChange={this.onChange}
              />
              <Row>
                <Col xs={12}>
                  <CustomInput
                    name="edit-vocabulary-namespace-uri"
                    label={i18n("vocabulary.preferredNamespaceUri")}
                    value={this.props.vocabulary.preferredNamespaceUri}
                    readOnly={true}
                    disabled={true}
                    hint={i18n("vocabulary.preferredNamespaceUri.editReadonly")}
                  />
                </Col>
              </Row>
              <Row>
                <Col xs={12}>
                  <CustomInput
                    name="edit-vocabulary-namespace-prefix"
                    label={i18n("vocabulary.preferredNamespacePrefix")}
                    value={this.state.preferredNamespacePrefix}
                    onChange={(e) =>
                      this.onChange({
                        preferredNamespacePrefix: e.target.value,
                      })
                    }
                  />
                </Col>
              </Row>
              <Row>
                <Col xs={12}>
                  <UnmappedPropertiesEdit
                    assetType="vocabulary"
                    properties={this.state.unmappedProperties}
                    ignoredProperties={VocabularyEdit.mappedPropertiesToIgnore()}
                    onChange={this.onPropertiesChange}
                    languages={languages}
                    language={language}
                  />
                </Col>
              </Row>
              <Row>
                <Col xs={12}>
                  <CustomInput
                    name="edit-document-label"
                    label={i18n("vocabulary.document.set.label")}
                    value={this.state.documentLabel}
                    onChange={(e) =>
                      this.onChange({ documentLabel: e.currentTarget.value })
                    }
                    hint={i18n("required")}
                  />
                </Col>
              </Row>
              <Row>
                <Col xs={12}>
                  <ButtonToolbar className="d-flex justify-content-center mt-4">
                    <Button
                      id="edit-vocabulary-submit"
                      onClick={this.onSave}
                      color="success"
                      size="sm"
                      disabled={this.isInvalid()}
                    >
                      {i18n("save")}
                    </Button>
                    <Button
                      id="edit-vocabulary-cancel"
                      onClick={this.props.cancel}
                      color="outline-dark"
                      size="sm"
                    >
                      {i18n("cancel")}
                    </Button>
                  </ButtonToolbar>
                </Col>
              </Row>
            </Form>
          </CardBody>
        </Card>
      </>
    );
  }

  private static mappedPropertiesToIgnore() {
    const toIgnore = Object.values(CONTEXT).map((value) =>
      typeof value === "string" ? value : value["@id"]
    );
    toIgnore.push(VocabularyUtils.RDF_TYPE);
    return toIgnore;
  }
}

export default connect(
  (state: TermItState) => ({ customAttributes: state.customAttributes }),
  (dispatch: ThunkDispatch) => {
    return {
      publishMessage: (message: Message) =>
        dispatch(publishMessageAction(message)),
    };
  }
)(injectIntl(withI18n(VocabularyEdit)));
