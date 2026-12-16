import { FileContentDetail } from "../FileContentDetail";
import VocabularyUtils from "../../../util/VocabularyUtils";
import { mockUseI18n } from "../../../__tests__/environment/IntlUtil";
import {
  flushPromises,
  renderWithIntl,
} from "../../../__tests__/environment/Environment";
import { act } from "react";
import AppNotification from "../../../model/AppNotification";
import { screen } from "@testing-library/react";
import en from "../../../i18n/en";
import * as redux from "react-redux";
import * as AsyncActions from "../../../action/AsyncActions";
import * as SyncActions from "../../../action/SyncActions";
import * as AsyncAnnotatorActions from "../../../action/AsyncAnnotatorActions";
import { type Mock, vi } from "vitest";

vi.mock("react-redux", async (importOriginal) => {
  const actual = (await importOriginal()) as any;
  return {
    ...actual,
    useSelector: vi.fn(),
    useDispatch: vi.fn(),
  };
});

vi.mock("../../annotator/Annotator", () => ({
  default: (props: { initialHtml: string }) => (
    <div data-testid="annotator">{props.initialHtml}</div>
  ),
}));

describe("FileDetail", () => {
  const fileIri = VocabularyUtils.create("http://file.org/file-iri");
  const vocabularyIri = VocabularyUtils.create(
    "http://vocabulary.org/vocabulary-iri"
  );
  let fileContent: string | null;
  let notifications: AppNotification[];
  let fakeDispatch: Mock;

  function mockSelectors() {
    (redux.useSelector as Mock).mockImplementation((selector) =>
      selector({ fileContent, notifications })
    );
  }

  beforeEach(() => {
    fileContent = "<html lang='en'><body>Test content</body></html>";
    notifications = [];
    mockSelectors();
    fakeDispatch = vi.fn().mockImplementation((action) => action);
    (redux.useDispatch as Mock).mockReturnValue(fakeDispatch);
    mockUseI18n();
    vi.spyOn(AsyncActions, "loadFileContent").mockReturnValue(
      "loadFileContent" as any
    );
    vi.spyOn(AsyncActions, "loadVocabulary").mockReturnValue(
      "loadVocabulary" as any
    );
    vi.spyOn(AsyncActions, "saveFileContent").mockReturnValue(
      "saveFileContent" as any
    );
    vi.spyOn(SyncActions, "clearFileContent").mockReturnValue(
      "clearFileContent" as any
    );
    vi.spyOn(SyncActions, "consumeNotification").mockReturnValue(
      "consumeNotification" as any
    );
    vi.spyOn(AsyncAnnotatorActions, "loadAllTerms").mockResolvedValue(
      {} as any
    );
  });

  function renderFileContentDetail(
    props: Partial<React.ComponentProps<typeof FileContentDetail>> = {}
  ) {
    return renderWithIntl(
      <FileContentDetail
        iri={fileIri}
        vocabularyIri={vocabularyIri}
        {...props}
      />
    );
  }

  it("loads file content on mount", async () => {
    renderFileContentDetail();
    await act(async () => {
      await flushPromises();
    });
    expect(AsyncActions.loadFileContent).toHaveBeenCalledWith(fileIri);
    expect(fakeDispatch).toHaveBeenCalledWith("loadFileContent");
  });

  it("loads vocabulary on mount", async () => {
    renderFileContentDetail();
    await act(async () => {
      await flushPromises();
    });
    expect(AsyncActions.loadVocabulary).toHaveBeenCalledWith(vocabularyIri);
    expect(fakeDispatch).toHaveBeenCalledWith("loadVocabulary");
  });

  it("renders annotator of file content", async () => {
    renderFileContentDetail();
    await act(async () => {
      await flushPromises();
    });
    expect(screen.getByTestId("annotator")).toHaveTextContent(
      fileContent as string
    );
  });

  it("fetches all terms within initialization", async () => {
    renderFileContentDetail();
    await act(async () => {
      await flushPromises();
    });
    expect(AsyncAnnotatorActions.loadAllTerms).toHaveBeenCalledWith(
      vocabularyIri,
      true
    );
  });

  it("resets file content before unmounting", () => {
    const { unmount } = renderFileContentDetail();
    unmount();
    expect(SyncActions.clearFileContent).toHaveBeenCalled();
    expect(fakeDispatch).toHaveBeenCalledWith("clearFileContent");
  });

  it("shows loading mask while content is being loaded", async () => {
    fileContent = null;
    const { rerender } = renderFileContentDetail();
    await act(async () => {
      await flushPromises();
    });
    expect(
      screen.getByText(en.messages["annotator.content.loading"])
    ).toBeInTheDocument();

    fileContent = "<html lang='en'><body>Test content</body></html>";
    mockSelectors();
    rerender(<FileContentDetail iri={fileIri} vocabularyIri={vocabularyIri} />);
    await act(async () => {
      await flushPromises();
    });
    expect(
      screen.queryByText(en.messages["annotator.content.loading"])
    ).not.toBeInTheDocument();
  });
});
