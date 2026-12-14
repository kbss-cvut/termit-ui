import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useDispatch } from "react-redux";
import { renderWithIntl } from "../../../__tests__/environment/Environment";
import { mockUseI18n } from "../../../__tests__/environment/IntlUtil";
import { SkosCollectionData } from "../../../model/Collection";
import Vocabulary from "../../../model/Vocabulary";
import { CollectionSelect } from "../CollectionSelect";

vi.mock("react-redux", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-redux")>()),
  useDispatch: vi.fn(),
}));

const vocabulary = new Vocabulary({
  iri: "http://example.com/vocabulary",
  label: { en: "Vocabulary" },
});
const collections: SkosCollectionData[] = ["One", "Two"].map((title) => ({
  iri: `http://example.com/collections/${title}`,
  title: { en: title },
  vocabulary: { iri: vocabulary.iri },
}));

describe("CollectionSelect", () => {
  beforeEach(() => {
    mockUseI18n();
    vi.mocked(useDispatch).mockReturnValue(
      vi.fn().mockResolvedValue({ payload: { pageContent: collections } })
    );
  });

  it.each(["object", "IRI"])("resolves a single %s value", async (kind) => {
    renderWithIntl(
      <CollectionSelect
        vocabulary={vocabulary}
        value={kind === "object" ? collections[0] : collections[0].iri}
        setValue={vi.fn()}
      />
    );
    expect(await screen.findByText("One")).toBeTruthy();
  });

  it.each(["objects", "IRIs"])("resolves multiple %s", async (kind) => {
    renderWithIntl(
      <CollectionSelect
        vocabulary={vocabulary}
        multi={true}
        value={kind === "objects" ? collections : collections.map((c) => c.iri)}
        setValue={vi.fn()}
      />
    );
    expect(await screen.findByText("One")).toBeTruthy();
    expect(await screen.findByText("Two")).toBeTruthy();
  });

  it("returns a collection object in single-selection mode", async () => {
    const setValue = vi.fn();
    renderWithIntl(
      <CollectionSelect
        vocabulary={vocabulary}
        value={null}
        setValue={setValue}
      />
    );
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "One" },
    });
    fireEvent.click(await screen.findByText("One"));
    expect(setValue).toHaveBeenLastCalledWith(
      expect.objectContaining({ iri: collections[0].iri })
    );
  });

  it("returns selected collections and an empty array when the last item is removed", async () => {
    const setValue = vi.fn();
    const { rerender } = renderWithIntl(
      <CollectionSelect
        vocabulary={vocabulary}
        multi={true}
        value={[]}
        setValue={setValue}
      />
    );
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "One" },
    });
    fireEvent.click(await screen.findByText("One"));
    expect(setValue).toHaveBeenLastCalledWith([
      expect.objectContaining({ iri: collections[0].iri }),
    ]);
    rerender(
      <CollectionSelect
        vocabulary={vocabulary}
        multi={true}
        value={[collections[0]]}
        setValue={setValue}
      />
    );
    fireEvent.click(await screen.findByRole("button", { name: "Remove One" }));
    expect(setValue).toHaveBeenLastCalledWith([]);
  });
});
