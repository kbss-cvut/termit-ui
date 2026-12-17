import * as React from "react";
import Term, { TermData } from "../../model/Term";
import { AnnotationSpanProps } from "./Annotator";
import parse, {
  domToReact,
  DOMNode,
  Element,
  HTMLReactParserOptions,
} from "html-react-parser";
import { ChildNode as DomHandlerNode } from "domhandler";
import AnnotationDomHelper from "./AnnotationDomHelper";
import HtmlParserUtils from "./HtmlParserUtils";
import Annotation from "./Annotation";
import HtmlDomUtils from "./HtmlDomUtils";
import Utils from "../../util/Utils";
import AccessLevel from "../../model/acl/AccessLevel";

interface AnnotatorContentProps {
  prefixMap: Map<string, string>;
  stickyAnnotationId: string;
  content: DomHandlerNode[];
  accessLevel: AccessLevel; // The level of access rights the current user has
  highlightedTerm: TermData | null;
  annotationLanguage?: string;

  onRemove: (annotationId: string | string[]) => void;
  onUpdate: (annotationSpan: AnnotationSpanProps, term: Term | null) => void;
  onResetSticky: () => void;
  onCreateTerm: (label: string, annotation: AnnotationSpanProps) => void;
}

const ANNOTATION_MINIMUM_SCORE_THRESHOLD = 0.65;

function preprocessAnchorNode(node: Element) {
  // Remove href from relative links, absolute links will open in blank tab
  if (!Utils.isLink(node.attribs.href)) {
    node.attribs["data-href"] = node.attribs.href;
    delete node.attribs.href;
  } else {
    node.attribs["data-target"] = node.attribs.target;
    node.attribs["target"] = "_blank";
    node.attribs["data-rel"] = node.attribs.rel;
    node.attribs["rel"] = "noopener noreferrer";
  }
}

const AnnotatorContent: React.FC<AnnotatorContentProps> = (props) => {
  const {
    prefixMap,
    stickyAnnotationId,
    content,
    onRemove,
    onUpdate,
    onResetSticky,
    onCreateTerm,
    accessLevel,
    highlightedTerm,
    annotationLanguage,
  } = props;

  // Using memoization to skip processing and re-rendering of the content DOM in case it hasn't changed
  const reactComponents = React.useMemo(() => {
    const options: HTMLReactParserOptions = {
      replace: (node) => {
        // Element from html-react-parser resolves to the same domhandler
        // class that html-dom-parser instantiates
        if (!(node instanceof Element)) {
          return;
        }
        if (node.name === "a") {
          preprocessAnchorNode(node);
          return;
        }
        // Custom annotated element processing
        if (!AnnotationDomHelper.isAnnotation(node, prefixMap)) {
          return;
        }
        const children = domToReact(node.children as DOMNode[], options);
        // filter annotations by score
        if (
          !AnnotationDomHelper.isAnnotationWithMinimumScore(
            node,
            ANNOTATION_MINIMUM_SCORE_THRESHOLD
          )
        ) {
          return (
            <React.Fragment key={node.attribs.about}>{children}</React.Fragment>
          );
        }
        const sticky = stickyAnnotationId === node.attribs.about;

        const attribs = HtmlParserUtils.resolveRDFAttributes(
          node.attribs,
          prefixMap
        );

        return (
          <Annotation
            key={node.attribs.about}
            tag={node.name}
            onRemove={onRemove}
            onUpdate={onUpdate}
            onResetSticky={onResetSticky}
            onCreateTerm={onCreateTerm}
            sticky={sticky}
            text={HtmlDomUtils.getTextContent(node)}
            accessLevel={accessLevel}
            highlight={
              highlightedTerm !== null &&
              node.attribs.resource === highlightedTerm.iri
            }
            language={annotationLanguage}
            {...attribs}
          >
            {children}
          </Annotation>
        );
      },
    };

    return parse(HtmlParserUtils.dom2html(content), options);
  }, [
    prefixMap,
    stickyAnnotationId,
    content,
    onRemove,
    onUpdate,
    onResetSticky,
    onCreateTerm,
    accessLevel,
    highlightedTerm,
    annotationLanguage,
  ]);

  return (
    <>
      {Utils.sanitizeArray(reactComponents).map((n, i) => (
        <React.Fragment key={i}>{n}</React.Fragment>
      ))}
    </>
  );
};

export default AnnotatorContent;
