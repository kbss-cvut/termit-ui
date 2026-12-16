import * as React from "react";
import classNames from "classnames";
import { useDispatch, useSelector } from "react-redux";
import TermItState from "../model/TermItState";
import { Container, Jumbotron, Nav, Navbar } from "reactstrap";
import { EMPTY_USER } from "../model/User";
import Routes from "../util/Routes";
import Footer from "./footer/Footer";
import { Route, Switch, useLocation } from "react-router";
import Messages from "./message/Messages";
import NavbarSearch from "./search/label/NavbarSearch";
import { ThunkDispatch } from "../util/Types";
import BreadcrumbRoute from "./breadcrumb/BreadcrumbRoute";
import { loadUser } from "../action/AsyncUserActions";
import Sidebar from "./sidebar/Sidebar";
import Dashboard from "./dashboard/Dashboard";
import ProfileRoute from "./profile/ProfileRoute";
import UserDropdown from "./misc/UserDropdown";
import { changeView } from "../action/SyncActions";
import Utils from "../util/Utils";
import Mask from "./misc/Mask";
import "./MainView.scss";
import Routing from "../util/Routing";
import { DEFAULT_CONFIGURATION } from "../model/Configuration";
import Breadcrumbs from "./breadcrumb/Breadcrumbs";
import { loadTermStates } from "../action/AsyncActions";
import { LongRunningTasksStatus } from "./main/LongRunningTasksStatus";
import SearchListenerHelper from "./search/SearchListenerHelper";
import { Banner } from "./main/Banner";
import { useI18n } from "./hook/useI18n";

const AdministrationRoute = React.lazy(
  () => import("./administration/AdministrationRoute")
);
const VocabularyManagementRoute = React.lazy(
  () => import("./vocabulary/VocabularyManagementRoute")
);
const Statistics = React.lazy(() => import("./statistics/Statistics"));
const AdvancedSearch = React.lazy(() => import("./search/AdvancedSearch"));

export const MainView: React.FC = () => {
  const { i18n } = useI18n();
  const dispatch: ThunkDispatch = useDispatch();
  const location = useLocation();
  const loading = useSelector((state: TermItState) => state.loading);
  const user = useSelector((state: TermItState) => state.user);
  const configuration = useSelector(
    (state: TermItState) => state.configuration
  );
  const sidebarExpanded = useSelector(
    (state: TermItState) => state.sidebarExpanded
  );
  const desktopView = useSelector((state: TermItState) => state.desktopView);

  const desktopViewRef = React.useRef(desktopView);
  desktopViewRef.current = desktopView;
  const userRef = React.useRef(user);
  userRef.current = user;

  React.useEffect(() => {
    dispatch(loadTermStates());
    if (userRef.current === EMPTY_USER) {
      Routing.saveOriginalTarget();
      dispatch(loadUser());
    }

    const handleResize = (): void => {
      if (Utils.isDesktopView() !== desktopViewRef.current) {
        dispatch(changeView());
      }
    };
    window.addEventListener("resize", handleResize, false);
    return () => window.removeEventListener("resize", handleResize, false);
  }, [dispatch]);

  const isDashboardRoute = location.pathname === Routes.dashboard.path;

  let content;
  if (user === EMPTY_USER || configuration === DEFAULT_CONFIGURATION) {
    content = (
      <div id="loading-placeholder" className="wrapper center">
        <Jumbotron>
          <h1>{i18n("message.welcome")}</h1>
        </Jumbotron>
      </div>
    );
  } else {
    content = (
      <div className="main-container">
        <SearchListenerHelper />
        <Sidebar />
        <div
          className={classNames(
            {
              "main-view-sidebar-expanded": sidebarExpanded,
              "main-view-sidebar-collapsed": !sidebarExpanded,
            },
            "flex-grow-1"
          )}
        >
          <header>
            {desktopView && (
              <Navbar
                id="navbar"
                light={true}
                fixed="top"
                className="bg-white navbar-top d-flex"
              >
                <Nav navbar={true} className="nav-search">
                  <NavbarSearch navbar={true} />
                </Nav>

                <Banner />

                <Nav>
                  <LongRunningTasksStatus />
                  <Nav navbar={true} className="nav-menu-user flex-row-reverse">
                    <UserDropdown dark={false} />
                  </Nav>
                </Nav>
              </Navbar>
            )}

            {!isDashboardRoute && (
              <Breadcrumbs className="breadcrumb-bar" separator="/" />
            )}
          </header>
          <Messages />
          <Container
            id="content-container"
            fluid={true}
            className={classNames("pt-3", "flex-grow-1", {
              "content-container-dashboard": isDashboardRoute,
            })}
          >
            <React.Suspense fallback={<Mask />}>
              <Switch>
                <BreadcrumbRoute
                  title={i18n("main.nav.admin")}
                  path={Routes.administration.path}
                  component={AdministrationRoute}
                />
                <BreadcrumbRoute
                  title={i18n("main.nav.vocabularies")}
                  path={Routes.vocabularies.path}
                  component={VocabularyManagementRoute}
                />
                <BreadcrumbRoute
                  title={i18n("main.nav.statistics")}
                  path={Routes.statistics.path}
                  component={Statistics}
                />
                <BreadcrumbRoute
                  title={i18n("main.nav.search")}
                  path={Routes.search.path}
                  component={AdvancedSearch}
                />
                <BreadcrumbRoute
                  title={i18n("main.user-profile")}
                  path={Routes.profile.path}
                  component={ProfileRoute}
                />
                <Route component={Dashboard} />
              </Switch>
            </React.Suspense>
          </Container>
        </div>
        <Footer authenticated={true} sidebarExpanded={sidebarExpanded} />
      </div>
    );
  }

  return (
    <div className="app-container relative">
      {loading && <Mask />}
      {content}
    </div>
  );
};

export default MainView;
