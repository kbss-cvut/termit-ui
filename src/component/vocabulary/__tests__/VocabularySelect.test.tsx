import {
  default as Vocabulary,
  EMPTY_VOCABULARY,
} from "../../../model/Vocabulary";
import VocabularySelect from "../VocabularySelect";
import { renderWithIntl } from "../../../__tests__/environment/Environment";
import { mockUseI18n } from "../../../__tests__/environment/IntlUtil";
import * as redux from "react-redux";
import * as Actions from "../../../action/AsyncActions";
import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, type Mock, vi } from "vitest";

vi.mock("react-redux", async (importOriginal) => {
  const actual = (await importOriginal()) as any;
  return {
    ...actual,
    useSelector: vi.fn(),
    useDispatch: vi.fn(),
  };
});

describe("VocabularySelect", () => {
  let voc: Vocabulary;
  let onVocabularySet: (voc: Vocabulary) => void;
  let vocabularies: { [key: string]: Vocabulary };

  beforeEach(() => {
    onVocabularySet = vi.fn();
    voc = EMPTY_VOCABULARY;
    vocabularies = {};
    vocabularies[EMPTY_VOCABULARY.iri] = EMPTY_VOCABULARY;
  });

  it.each(["string", "component"])(
    "renders the supplied %s label",
    (labelType) => {
      (redux.useSelector as Mock).mockReturnValue({});
      (redux.useDispatch as Mock).mockReturnValue(vi.fn());
      mockUseI18n();
      renderWithIntl(
        <VocabularySelect
          label={
            labelType === "string" ? "Vocabulary" : <span>Vocabulary</span>
          }
          value={null}
          onChange={onVocabularySet}
        />
      );
      const formGroup = screen.getByRole("combobox").closest(".form-group");
      expect(formGroup).not.toBeNull();
      expect(formGroup?.contains(screen.getByText("Vocabulary"))).toBe(true);
    }
  );

  it("loads vocabularies on mount", () => {
    (redux.useSelector as Mock).mockReturnValue({});
    const fakeDispatch = vi.fn();
    (redux.useDispatch as Mock).mockReturnValue(fakeDispatch);
    const loadAction = vi.fn();
    vi.spyOn(Actions, "loadVocabulariesIfNotLoaded").mockReturnValue(
      loadAction
    );
    mockUseI18n();
    renderWithIntl(<VocabularySelect value={voc} onChange={onVocabularySet} />);
    expect(Actions.loadVocabulariesIfNotLoaded).toHaveBeenCalled();
    expect(fakeDispatch).toHaveBeenCalledWith(loadAction);
  });

  it("selects a vocabulary from the searchable selector", async () => {
    const selected = new Vocabulary({
      iri: "urn:vocabulary:selected",
      label: { en: "Selected vocabulary", cs: "Vybraný slovník" },
    });
    (redux.useSelector as Mock).mockReturnValue({
      ...vocabularies,
      [selected.iri]: selected,
    });
    (redux.useDispatch as Mock).mockReturnValue(vi.fn());
    mockUseI18n();
    renderWithIntl(
      <VocabularySelect value={null} onChange={onVocabularySet} />
    );
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Selected" },
    });
    fireEvent.click(
      await screen.findByText(
        (_, element) =>
          element?.className === "result-item" &&
          element.textContent === "Selected vocabulary"
      )
    );
    expect(onVocabularySet).toHaveBeenCalledWith(
      expect.objectContaining({ iri: selected.iri, label: selected.label })
    );
  });

  it("resolves an IRI value when vocabularies are loaded", () => {
    (redux.useSelector as Mock).mockReturnValue({});
    (redux.useDispatch as Mock).mockReturnValue(vi.fn());
    mockUseI18n();
    const selected = new Vocabulary({
      iri: "urn:vocabulary:selected",
      label: { en: "Selected vocabulary" },
    });
    const { rerender } = renderWithIntl(
      <VocabularySelect value={selected.iri} onChange={onVocabularySet} />
    );
    (redux.useSelector as Mock).mockReturnValue({
      [selected.iri]: selected,
    });
    rerender(
      <VocabularySelect value={selected.iri} onChange={onVocabularySet} />
    );
    expect(screen.getByText("Selected vocabulary")).toBeTruthy();
    expect(onVocabularySet).not.toHaveBeenCalled();
  });

  it.each(["objects", "IRIs"])(
    "renders multiple selected vocabularies supplied as %s",
    (valueType) => {
      const selected = [
        new Vocabulary({ iri: "urn:vocabulary:one", label: { en: "One" } }),
        new Vocabulary({ iri: "urn:vocabulary:two", label: { en: "Two" } }),
      ];
      (redux.useSelector as Mock).mockReturnValue(
        Object.fromEntries(selected.map((v) => [v.iri, v]))
      );
      (redux.useDispatch as Mock).mockReturnValue(vi.fn());
      mockUseI18n();
      renderWithIntl(
        <VocabularySelect
          multi={true}
          value={
            valueType === "objects" ? selected : selected.map((v) => v.iri)
          }
          onChange={vi.fn()}
        />
      );
      expect(screen.getByText("One")).toBeTruthy();
      expect(screen.getByText("Two")).toBeTruthy();
    }
  );

  it("returns all selected vocabularies when adding and removing a selection", async () => {
    const one = new Vocabulary({
      iri: "urn:vocabulary:one",
      label: { en: "One" },
    });
    const two = new Vocabulary({
      iri: "urn:vocabulary:two",
      label: { en: "Two" },
    });
    (redux.useSelector as Mock).mockReturnValue({
      [one.iri]: one,
      [two.iri]: two,
    });
    (redux.useDispatch as Mock).mockReturnValue(vi.fn());
    mockUseI18n();
    const onChange = vi.fn();
    const { rerender } = renderWithIntl(
      <VocabularySelect multi={true} value={[one.iri]} onChange={onChange} />
    );
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Two" },
    });
    fireEvent.click(await screen.findByText("Two"));
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ iri: one.iri }),
      expect.objectContaining({ iri: two.iri }),
    ]);
    rerender(
      <VocabularySelect multi={true} value={[one, two]} onChange={onChange} />
    );
    fireEvent.click(screen.getByRole("button", { name: "Remove One" }));
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ iri: two.iri }),
    ]);
    rerender(
      <VocabularySelect multi={true} value={[two]} onChange={onChange} />
    );
    fireEvent.click(screen.getByRole("button", { name: "Remove Two" }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it("renders the selected vocabulary even before options are loaded", () => {
    (redux.useSelector as Mock).mockReturnValue({});
    (redux.useDispatch as Mock).mockReturnValue(vi.fn());
    mockUseI18n();
    const selected = new Vocabulary({
      iri: "urn:vocabulary:selected",
      label: { en: "Selected vocabulary" },
    });
    const { container } = renderWithIntl(
      <VocabularySelect
        id="vocabulary-select"
        value={selected}
        onChange={onVocabularySet}
      />
    );
    expect(screen.getByText("Selected vocabulary")).toBeTruthy();
    expect(container.querySelector("#vocabulary-select")).toBeTruthy();
    expect(
      container.querySelector(".react-select__clear-indicator")
    ).toBeNull();
  });
});
