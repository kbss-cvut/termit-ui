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
