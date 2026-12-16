import { renderWithIntl } from "../../../__tests__/environment/Environment";
import { MemoryRouter } from "react-router-dom";
import { MainView } from "../MainView";
import { mockUseI18n } from "../../../__tests__/environment/IntlUtil";
import * as redux from "react-redux";
import * as AsyncActions from "../../../action/AsyncActions";
import type { Mock } from "vitest";

vi.mock("react-redux", async (importOriginal) => {
  const actual = (await importOriginal()) as any;
  return {
    ...actual,
    useSelector: vi.fn(),
    useDispatch: vi.fn(),
  };
});

vi.mock("../Sidebar", () => ({ default: () => null }));
vi.mock("../Dashboard", () => ({ default: () => null }));
vi.mock("../../search/NavbarSearch", () => ({ default: () => null }));
vi.mock("../../search/label/NavbarSearch", () => ({ default: () => null }));
vi.mock("../../search/SearchListenerHelper", () => ({ default: () => null }));
vi.mock("../../breadcrumb/Breadcrumbs", () => ({ default: () => null }));
vi.mock("../../breadcrumb/BreadcrumbRoute", () => ({ default: () => null }));
vi.mock("../../message/Messages", () => ({ default: () => null }));
vi.mock("../../footer/Footer", () => ({ default: () => null }));

describe("Public MainView", () => {
  let fakeDispatch: Mock;

  beforeEach(() => {
    vi.clearAllMocks();
    fakeDispatch = vi.fn().mockImplementation((action) => action);
    (redux.useDispatch as Mock).mockReturnValue(fakeDispatch);
    (redux.useSelector as Mock).mockImplementation((selector) =>
      selector({
        loading: false,
        sidebarExpanded: false,
        desktopView: true,
      })
    );
    mockUseI18n();
    vi.spyOn(AsyncActions, "loadConfiguration").mockReturnValue(
      "loadConfiguration" as any
    );
    vi.spyOn(AsyncActions, "loadTermStates").mockReturnValue(
      "loadTermStates" as any
    );
  });

  it("loads configuration on mount", () => {
    renderWithIntl(
      <MemoryRouter>
        <MainView />
      </MemoryRouter>
    );
    expect(AsyncActions.loadConfiguration).toHaveBeenCalled();
    expect(AsyncActions.loadTermStates).toHaveBeenCalled();
    expect(fakeDispatch).toHaveBeenCalledWith("loadConfiguration");
    expect(fakeDispatch).toHaveBeenCalledWith("loadTermStates");
  });
});
