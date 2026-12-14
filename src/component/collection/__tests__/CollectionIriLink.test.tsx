import { MemoryRouter } from "react-router-dom";
import { waitFor } from "@testing-library/react";
import {
  mockStore,
  renderWithIntl,
} from "../../../__tests__/environment/Environment";
import Generator from "../../../__tests__/environment/Generator";
import Ajax from "../../../util/Ajax";
import Constants from "../../../util/Constants";
import JsonLdUtils from "../../../util/JsonLdUtils";
import { CollectionIriLink } from "../CollectionIriLink";

vi.mock("../../misc/AssetLabel", () => ({ default: () => <span>Asset</span> }));

describe("CollectionIriLink", () => {
  const iri = "http://example.com/collections/example";

  it("loads the collection without vocabulary and links to its actual owner", async () => {
    mockStore.getState().vocabulary = Generator.generateVocabulary();
    vi.spyOn(Ajax, "get").mockResolvedValue({});
    vi.spyOn(JsonLdUtils, "compactAndResolveReferences").mockResolvedValue({
      iri,
      title: { en: "Example" },
      vocabulary: { iri: "http://example.com/vocabularies/owner" },
    });
    const { container } = renderWithIntl(
      <MemoryRouter>
        <CollectionIriLink iri={iri} id="collection-link" />
      </MemoryRouter>
    );
    await waitFor(() => {
      expect(container.querySelector("#collection-link")).not.toBeNull();
    });
    expect(Ajax.get).toHaveBeenCalledWith(
      `${Constants.API_PREFIX}/collections/example`,
      expect.anything()
    );
    const link = container.querySelector("#collection-link")!;
    expect(link.textContent).toBe("Asset");
    expect(link.getAttribute("href")).toBe(
      "/vocabularies/owner/collections/example?namespace=" +
        encodeURIComponent("http://example.com/vocabularies/") +
        "&collectionNamespace=" +
        encodeURIComponent("http://example.com/collections/")
    );
  });

  it("does not render an internal link before the collection is resolved", () => {
    vi.spyOn(Ajax, "get").mockReturnValue(new Promise(() => {}));
    const { container } = renderWithIntl(
      <MemoryRouter>
        <CollectionIriLink iri={iri} id="collection-link" />
      </MemoryRouter>
    );
    expect(container.querySelector("#collection-link")).toBeNull();
    expect(container.textContent).toContain(iri);
  });
});
