import VocabularyUtils, { IRI } from "../../../util/VocabularyUtils";
import { TextAnalysisRecord } from "../../../model/TextAnalysisRecord";
import { createMemoryHistory, MemoryHistory } from "history";
import { Route, Router } from "react-router-dom";
import { ResourceFileDetail } from "../ResourceFileDetail";
import { mockUseI18n } from "../../../__tests__/environment/IntlUtil";
import File from "../../../model/File";
import Generator from "../../../__tests__/environment/Generator";
import Resource, { EMPTY_RESOURCE } from "../../../model/Resource";
import Routes from "../../../util/Routes";
import { act, render, screen, waitFor } from "@testing-library/react";
import * as redux from "react-redux";
import * as AsyncActions from "../../../action/AsyncActions";
import * as SyncActions from "../../../action/SyncActions";
import type { Mock } from "vitest";

vi.mock("react-redux", async (importOriginal) => {
  const actual = (await importOriginal()) as any;
  return {
    ...actual,
    useSelector: vi.fn(),
    useDispatch: vi.fn(),
  };
});

vi.mock("../../file/FileContentDetail", () => ({
  default: ({
    vocabularyIri,
    scrollTo,
  }: {
    vocabularyIri: IRI;
    scrollTo?: { exactMatch: string };
  }) => (
    <div>
      <div data-testid="file-detail">{JSON.stringify(vocabularyIri)}</div>
      {scrollTo && <div>{scrollTo.exactMatch}</div>}
    </div>
  ),
}));
vi.mock("../../vocabulary/VocabularySelect", () => ({
  default: () => <div>Vocabulary selector</div>,
}));

describe("ResourceFileDetail", () => {
  const resourceName = "test-resource";
  const resourceNamespace = VocabularyUtils.FILE + "/";
  let history: MemoryHistory;
  let resource: Resource;
  let routeTransitionPayload: { [key: string]: any };
  let fakeDispatch: Mock;

  function mockSelectors() {
    (redux.useSelector as Mock).mockImplementation((selector) =>
      selector({ selectedFile: resource, routeTransitionPayload })
    );
  }

  function url(fileName = resourceName, namespace = resourceNamespace) {
    return `/vocabularies/voc/document/${fileName}?fileNamespace=${namespace}`;
  }

  beforeEach(() => {
    vi.clearAllMocks();
    resource = new File({
      iri: resourceNamespace + resourceName,
      label: "Test resource",
      types: [VocabularyUtils.FILE, VocabularyUtils.RESOURCE],
    });
    routeTransitionPayload = {};
    history = createMemoryHistory({ initialEntries: [url()] });
    fakeDispatch = vi.fn().mockImplementation((action) => action);
    (redux.useDispatch as Mock).mockReturnValue(fakeDispatch);
    mockSelectors();
    mockUseI18n();
    vi.spyOn(AsyncActions, "loadResource").mockReturnValue(
      "loadResource" as any
    );
    vi.spyOn(AsyncActions, "loadLatestTextAnalysisRecord").mockResolvedValue(
      null as any
    );
    vi.spyOn(SyncActions, "clearResource").mockReturnValue(
      "clearResource" as any
    );
    vi.spyOn(SyncActions, "popRoutingPayload").mockReturnValue(
      "popRoutingPayload" as any
    );
  });

  function renderDetail() {
    return render(
      <Route path={Routes.annotateFile.path}>
        <ResourceFileDetail />
      </Route>,
      {
        wrapper: ({ children }) => (
          <Router history={history}>{children}</Router>
        ),
      }
    );
  }

  function rerenderDetail(rerender: (ui: React.ReactElement) => void) {
    rerender(
      <Route path={Routes.annotateFile.path}>
        <ResourceFileDetail />
      </Route>
    );
  }

  function setOwner(vocabularyIri = Generator.generateUri()) {
    (resource as File).owner = {
      iri: Generator.generateUri(),
      label: "Test document",
      vocabulary: { iri: vocabularyIri },
      files: [resource as File],
    };
    return vocabularyIri;
  }

  function expectVocabulary(iri: string) {
    expect(screen.getByTestId("file-detail")).toHaveTextContent(
      JSON.stringify(VocabularyUtils.create(iri))
    );
  }

  function mockAnalysisRecord() {
    const vocabularyIri = Generator.generateUri();
    (
      AsyncActions.loadLatestTextAnalysisRecord as unknown as Mock
    ).mockResolvedValue(
      new TextAnalysisRecord({
        iri: Generator.generateUri(),
        analyzedResource: resource,
        created: new Date().toISOString(),
        vocabularies: [{ iri: vocabularyIri }],
      })
    );
    return vocabularyIri;
  }

  it("loads resource on mount", async () => {
    renderDetail();
    await act(async () => {});
    expect(AsyncActions.loadResource).toHaveBeenCalledWith(
      VocabularyUtils.create(resourceNamespace + resourceName)
    );
    expect(fakeDispatch).toHaveBeenCalledWith("loadResource");
  });

  it("retrieves vocabulary IRI from provided resource when it belongs to a document related to a vocabulary", async () => {
    const vocabularyIri = setOwner();
    renderDetail();
    await act(async () => {});
    expectVocabulary(vocabularyIri);
    expect(AsyncActions.loadLatestTextAnalysisRecord).not.toHaveBeenCalled();
  });

  it("retrieves vocabulary IRI from resource when it belongs to a document related to a vocabulary on update", async () => {
    const vocabularyIri = setOwner();
    resource = EMPTY_RESOURCE;
    mockSelectors();
    const view = renderDetail();
    await act(async () => {});
    resource = new File({
      iri: resourceNamespace + resourceName,
      label: "Test resource",
      types: [VocabularyUtils.FILE, VocabularyUtils.RESOURCE],
    });
    setOwner(vocabularyIri);
    mockSelectors();
    rerenderDetail(view.rerender);
    await act(async () => {});
    expectVocabulary(vocabularyIri);
  });

  it("retrieves latest text analysis record for a standalone file on mount", async () => {
    const vocabularyIri = mockAnalysisRecord();
    renderDetail();
    await act(async () => {});
    expect(AsyncActions.loadLatestTextAnalysisRecord).toHaveBeenCalledWith(
      VocabularyUtils.create(resourceNamespace + resourceName)
    );
    await waitFor(() => expectVocabulary(vocabularyIri));
  });

  it("retrieves latest text analysis record for a standalone file", async () => {
    const vocabularyIri = mockAnalysisRecord();
    resource = EMPTY_RESOURCE;
    mockSelectors();
    const view = renderDetail();
    await act(async () => {});
    resource = new File({
      iri: resourceNamespace + resourceName,
      label: "Test resource",
      types: [VocabularyUtils.FILE, VocabularyUtils.RESOURCE],
    });
    mockSelectors();
    rerenderDetail(view.rerender);
    await act(async () => {});
    expect(AsyncActions.loadLatestTextAnalysisRecord).toHaveBeenCalledWith(
      VocabularyUtils.create(resourceNamespace + resourceName)
    );
    await waitFor(() => expectVocabulary(vocabularyIri));
  });

  it("renders vocabulary selector when no text analysis record exists for a standalone file", async () => {
    resource = EMPTY_RESOURCE;
    mockSelectors();
    const view = renderDetail();
    await act(async () => {});
    resource = new File({
      iri: resourceNamespace + resourceName,
      label: "Test resource",
      types: [VocabularyUtils.FILE, VocabularyUtils.RESOURCE],
    });
    mockSelectors();
    rerenderDetail(view.rerender);
    await act(async () => {});
    expect(AsyncActions.loadLatestTextAnalysisRecord).toHaveBeenCalledWith(
      VocabularyUtils.create(resourceNamespace + resourceName)
    );
    await waitFor(() =>
      expect(screen.getByText("Vocabulary selector")).toBeInTheDocument()
    );
    expect(screen.queryByTestId("file-detail")).not.toBeInTheDocument();
  });

  it("rechecks for Vocabulary IRI when new File is provided", async () => {
    setOwner();
    const view = renderDetail();
    await act(async () => {});
    const vocabularyIri = Generator.generateUri();
    resource = new File({
      iri: Generator.generateUri(),
      label: resourceName,
      owner: {
        iri: Generator.generateUri(),
        label: "Test document two",
        vocabulary: { iri: vocabularyIri },
        files: [],
      },
      types: [VocabularyUtils.FILE, VocabularyUtils.RESOURCE],
    });
    mockSelectors();
    rerenderDetail(view.rerender);
    await act(async () => {});
    expectVocabulary(vocabularyIri);
  });

  it("does not attempt to load text analysis record when current resource is empty", async () => {
    setOwner();
    const view = renderDetail();
    await act(async () => {});
    (AsyncActions.loadLatestTextAnalysisRecord as unknown as Mock).mockClear();
    resource = EMPTY_RESOURCE;
    mockSelectors();
    rerenderDetail(view.rerender);
    await act(async () => {});
    expect(AsyncActions.loadLatestTextAnalysisRecord).not.toHaveBeenCalled();
  });

  it("does not attempt to load text analysis record when current resource is not file", async () => {
    resource = new Resource({
      iri: Generator.generateUri(),
      label: "test resource",
      types: [VocabularyUtils.RESOURCE],
    });
    mockSelectors();
    renderDetail();
    await act(async () => {});
    expect(AsyncActions.loadLatestTextAnalysisRecord).not.toHaveBeenCalled();
  });

  it("extracts selector of annotation to highlight from route transition payload", async () => {
    setOwner();
    const selector = {
      iri: Generator.generateUri(),
      exactMatch: "test-term",
      types: [VocabularyUtils.TEXT_QUOTE_SELECTOR],
    };
    routeTransitionPayload = {
      [Routes.annotateFile.name]: { selector },
    };
    mockSelectors();
    renderDetail();
    await act(async () => {});
    expect(screen.getByText(selector.exactMatch)).toBeInTheDocument();
  });

  it("clears route transition payload for file annotation route after mount", async () => {
    renderDetail();
    await act(async () => {});
    expect(SyncActions.popRoutingPayload).toHaveBeenCalledWith(
      Routes.annotateFile
    );
    expect(fakeDispatch).toHaveBeenCalledWith("popRoutingPayload");
  });

  it("reloads resource when filename in URL changes", async () => {
    renderDetail();
    await act(async () => {});
    const newResourceName = "different-resource";
    await act(async () => {
      history.push(url(newResourceName));
    });
    expect(AsyncActions.loadResource).toHaveBeenCalledWith(
      VocabularyUtils.create(resourceNamespace + newResourceName)
    );
  });

  it("reloads resource when namespace in URL changes", async () => {
    renderDetail();
    await act(async () => {});
    const newNamespace = `${Generator.generateUri()}/`;
    await act(async () => {
      history.push(url(resourceName, newNamespace));
    });
    expect(AsyncActions.loadResource).toHaveBeenCalledWith(
      VocabularyUtils.create(newNamespace + resourceName)
    );
  });

  it("sets vocabulary IRI in state to undefined to force its reload when namespace in URL changes", async () => {
    const vocabularyIri = setOwner();
    renderDetail();
    await act(async () => {});
    expectVocabulary(vocabularyIri);
    await act(async () => {
      history.push(url(resourceName, `${Generator.generateUri()}/`));
    });
    expect(screen.queryByTestId("file-detail")).not.toBeInTheDocument();
  });

  // Bug #1587
  it("does not reset vocabulary IRI when namespace is only encoded", async () => {
    const vocabularyIri = setOwner();
    renderDetail();
    await act(async () => {});
    expectVocabulary(vocabularyIri);
    await act(async () => {
      history.push(
        `/vocabularies/voc/document/${resourceName}?fileNamespace=` +
          encodeURIComponent(resourceNamespace)
      );
    });
    expectVocabulary(vocabularyIri);
  });

  it("clears resource on unmount", async () => {
    const view = renderDetail();
    await act(async () => {});
    view.unmount();
    expect(SyncActions.clearResource).toHaveBeenCalled();
    expect(fakeDispatch).toHaveBeenCalledWith("clearResource");
  });
});
