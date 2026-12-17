import * as React from "react";
import parse, { domToReact, DOMNode, Element } from "html-react-parser";

interface FTSMatchProps {
  match: string;
}

/**
 * Renders the matching field and text snippet with the match(es) visualizing the match(es) in the text.
 */
export const FTSMatch: React.FC<FTSMatchProps> = (props: FTSMatchProps) => {
  return (
    <React.Fragment>
      {parse(props.match, {
        replace: (domNode) => {
          // Render matches in the snippet with some sort of emphasis
          if (domNode instanceof Element && domNode.name === "em") {
            return (
              <span className="search-result-snippet-match">
                {domToReact(domNode.children as DOMNode[])}
              </span>
            );
          }
          return undefined;
        },
      })}
    </React.Fragment>
  );
};

export default FTSMatch;
