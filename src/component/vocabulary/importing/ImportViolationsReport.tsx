import React from "react";
import { FaCircleExclamation } from "react-icons/fa6";
import { Table } from "reactstrap";
import ValidationResult from "../../../model/ValidationResult";
import { getLocalized } from "../../../model/MultilingualString";
import { useI18n } from "../../hook/useI18n";

export const ImportViolationsReport: React.FC<{
  violations: ValidationResult[];
}> = ({ violations }) => {
  const { locale } = useI18n();
  const violationsByTerm = new Map<string, ValidationResult[]>();
  for (const violation of violations) {
    const termIri = violation.term.iri!;
    const group = violationsByTerm.get(termIri);
    if (group) {
      group.push(violation);
    } else {
      violationsByTerm.set(termIri, [violation]);
    }
  }

  return (
    <Table size="sm">
      <tbody>
        {Array.from(violationsByTerm, ([termIri, results]) => (
          <tr key={termIri}>
            <th scope="row" style={{ overflowWrap: "anywhere", width: "40%" }}>
              {termIri}
            </th>
            <td style={{ overflowWrap: "anywhere" }}>
              <ul className="list-unstyled mb-0">
                {results.map((result, index) => (
                  <li key={index} className="d-flex align-items-baseline">
                    <FaCircleExclamation
                      className="text-danger mr-2 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span>{getLocalized(result.message, locale)}</span>
                  </li>
                ))}
              </ul>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
