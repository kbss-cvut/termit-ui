import Term from "../../../model/Term";

/**
 * Maps types to tree select options.
 * @param types types to map
 */
export function mapTypeOptions(types: { [key: string]: Term }): Term[] {
  if (!types) {
    return [];
  }
  const typesMap: Record<string, Term> = {};
  // Make a deep copy of the available types since we're going to modify them for the tree select
  Object.keys(types).forEach((t) => (typesMap[t] = new Term(types[t])));
  const options = Object.keys(typesMap).map((k) => typesMap[k]);
  options.forEach((t) => {
    if (t.plainSubTerms) {
      // The tree-select needs parent for proper function
      t.plainSubTerms.forEach((st: string) => (typesMap[st].parent = t.iri));
    }
  });
  return options;
}
