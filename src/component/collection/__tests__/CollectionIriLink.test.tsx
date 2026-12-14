import { MemoryRouter } from "react-router-dom";
import {
  mockStore,
  renderWithIntl,
} from "../../../__tests__/environment/Environment";
import Generator from "../../../__tests__/environment/Generator";
import { CollectionIriLink } from "../CollectionIriLink";

vi.mock("../../misc/AssetLabel", () => ({ default: () => <span>Asset</span> }));

describe("CollectionIriLink", () => {
  it("links to the collection in the currently loaded vocabulary", () => {
    const vocabulary = Generator.generateVocabulary();
    vocabulary.iri = "http://example.com/vocabularies/current";
    mockStore.getState().vocabulary = vocabulary;
    const { container } = renderWithIntl(
      <MemoryRouter>
        <CollectionIriLink
          iri="http://example.com/collections/example"
          id="collection-link"
        />
      </MemoryRouter>
    );
    const link = container.querySelector("#collection-link")!;
    expect(link.textContent).toBe("Asset");
    expect(link.getAttribute("href")).toBe(
      "/vocabularies/current/collections/example?namespace=" +
        encodeURIComponent("http://example.com/vocabularies/") +
        "&collectionNamespace=" +
        encodeURIComponent("http://example.com/collections/")
    );
  });
});
