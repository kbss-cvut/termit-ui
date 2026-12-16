import { screen } from "@testing-library/react";
import { MainView } from "../MainView";
import User, { EMPTY_USER } from "../../model/User";
import {
  Configuration,
  DEFAULT_CONFIGURATION,
} from "../../model/Configuration";
import { mockUseI18n } from "../../__tests__/environment/IntlUtil";
import Generator from "../../__tests__/environment/Generator";
import Constants from "../../util/Constants";
import { renderWithIntl } from "../../__tests__/environment/Environment";
import { MemoryRouter } from "react-router";
import TermItState from "../../model/TermItState";
import * as redux from "react-redux";
import * as AsyncUserActions from "../../action/AsyncUserActions";
import * as AsyncActions from "../../action/AsyncActions";
import * as SyncActions from "../../action/SyncActions";
import type { Mock } from "vitest";

vi.mock("react-redux", async (importOriginal) => {
  const actual = (await importOriginal()) as any;
  return {
    ...actual,
    useSelector: vi.fn(),
    useDispatch: vi.fn(),
  };
});

// MainView pulls in the whole application tree (sidebar, dashboard widgets, lazy-loaded
// route modules, ...). Since RTL - unlike Enzyme's shallow rendering - always renders the
// full tree, these heavy/unrelated children are stubbed out so the tests stay focused on
// MainView's own rendering logic (placeholder, navbar, breadcrumb).
vi.mock("../dashboard/Dashboard", () => ({
  default: () => <div data-testid="dashboard" />,
}));
vi.mock("../sidebar/Sidebar", () => ({
  default: () => <div data-testid="sidebar" />,
}));
vi.mock("../footer/Footer", () => ({
  default: () => <div data-testid="footer" />,
}));
vi.mock("../search/label/NavbarSearch", () => ({
  default: () => <div data-testid="navbar-search" />,
}));
vi.mock("../search/SearchListenerHelper", () => ({
  default: () => null,
}));
vi.mock("../misc/UserDropdown", () => ({
  default: () => <div data-testid="user-dropdown" />,
}));
vi.mock("../profile/ProfileRoute", () => ({
  default: () => <div data-testid="profile-route" />,
}));
vi.mock("../administration/AdministrationRoute", () => ({
  default: () => <div data-testid="administration-route" />,
}));
vi.mock("../vocabulary/VocabularyManagementRoute", () => ({
  default: () => <div data-testid="vocabulary-management-route" />,
}));
vi.mock("../statistics/Statistics", () => ({
  default: () => <div data-testid="statistics" />,
}));
vi.mock("../search/AdvancedSearch", () => ({
  default: () => <div data-testid="advanced-search" />,
}));

describe("MainView", () => {
  const nonEmptyUser = new User({
    firstName: "Catherine",
    lastName: "Halsey",
    username: "halsey@unsc.org",
    iri: Generator.generateUri(),
  });
  const configuration: Configuration = {
    iri: Generator.generateUri(),
    language: Constants.DEFAULT_LANGUAGE,
    roles: [],
    maxFileUploadSize: "10MB",
    versionSeparator: "/version",
    indexedLanguages: [],
  };

  let user: User;
  let config: Configuration;
  let desktopView: boolean;
  let fakeDispatch: Mock;

  function mockSelectors() {
    (redux.useSelector as Mock).mockImplementation((selector) =>
      selector(
        Object.assign(new TermItState(), {
          loading: false,
          user,
          configuration: config,
          sidebarExpanded: true,
          desktopView,
        })
      )
    );
  }

  beforeEach(() => {
    vi.clearAllMocks();
    user = nonEmptyUser;
    config = configuration;
    desktopView = true;
    fakeDispatch = vi.fn().mockImplementation((action) => action);
    (redux.useDispatch as Mock).mockReturnValue(fakeDispatch);
    mockSelectors();
    mockUseI18n();
    vi.spyOn(AsyncUserActions, "loadUser").mockResolvedValue({} as any);
    vi.spyOn(AsyncActions, "loadTermStates").mockReturnValue(
      "loadTermStates" as any
    );
    vi.spyOn(SyncActions, "changeView").mockReturnValue("changeView" as any);
  });

  function renderMainView(pathname: string = "/") {
    return renderWithIntl(
      <MemoryRouter initialEntries={[pathname]}>
        <MainView />
      </MemoryRouter>
    );
  }

  describe("component mount", () => {
    it("loads user on mount", () => {
      user = EMPTY_USER;
      config = DEFAULT_CONFIGURATION;
      mockSelectors();
      renderMainView();
      expect(AsyncUserActions.loadUser).toHaveBeenCalled();
      expect(AsyncActions.loadTermStates).toHaveBeenCalled();
    });

    it("does not load user when it is already present in store", () => {
      config = DEFAULT_CONFIGURATION;
      mockSelectors();
      renderMainView();
      expect(AsyncUserActions.loadUser).not.toHaveBeenCalled();
    });

    it("renders placeholder UI when user is being loaded", () => {
      user = EMPTY_USER;
      config = DEFAULT_CONFIGURATION;
      mockSelectors();
      const { container } = renderMainView();
      expect(container.querySelector("#loading-placeholder")).toBeTruthy();
    });
  });

  it("does not render breadcrumb on dashboard", () => {
    const { container } = renderMainView("/");
    expect(container.querySelector(".breadcrumb-bar")).toBeFalsy();
  });

  it("renders breadcrumb on route different to dashboard", async () => {
    const { container } = renderMainView("/vocabularies");
    await screen.findByTestId("vocabulary-management-route");
    expect(container.querySelector(".breadcrumb-bar")).toBeTruthy();
  });

  it("renders navbar on >= 768px", () => {
    const { container } = renderMainView();
    expect(container.querySelector("#navbar")).toBeTruthy();
  });

  it("does not render navbar on > 768px", () => {
    desktopView = false;
    mockSelectors();
    const { container } = renderMainView();
    expect(container.querySelector("#navbar")).toBeFalsy();
  });
});
