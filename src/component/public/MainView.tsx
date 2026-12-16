import * as React from "react";
import { Route, Switch, useLocation } from "react-router";
import Utils from "../../util/Utils";
import classNames from "classnames";
import { Container, Nav, Navbar, NavItem } from "reactstrap";
import Messages from "../message/Messages";
import BreadcrumbRoute from "../breadcrumb/BreadcrumbRoute";
import Routes from "../../util/Routes";
import Footer from "../footer/Footer";
import { useDispatch, useSelector } from "react-redux";
import TermItState from "../../model/TermItState";
import { ThunkDispatch } from "../../util/Types";
import { changeView } from "../../action/SyncActions";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import { FaUserSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import VocabularyManagementRoute from "./vocabulary/VocabularyManagementRoute";
import NavbarSearch from "../search/label/NavbarSearch";
import AdvancedSearch from "../search/AdvancedSearch";
import "../MainView.scss";
import { loadConfiguration, loadTermStates } from "../../action/AsyncActions";
import SearchListenerHelper from "../search/SearchListenerHelper";
import Breadcrumbs from "../breadcrumb/Breadcrumbs";
import Routing, { PUBLIC_LOGIN_ROUTE } from "../../util/Routing";
import { getEnv } from "../../util/Constants";
import ConfigParam from "../../util/ConfigParam";
import Mask from "../misc/Mask";
import { useI18n } from "../hook/useI18n";

export const MainView: React.FC = () => {
  const { i18n } = useI18n();
  const dispatch: ThunkDispatch = useDispatch();
  const location = useLocation();
  const loading = useSelector((state: TermItState) => state.loading);
  const sidebarExpanded = useSelector(
    (state: TermItState) => state.sidebarExpanded
  );
  const desktopView = useSelector((state: TermItState) => state.desktopView);

  const desktopViewRef = React.useRef(desktopView);
  desktopViewRef.current = desktopView;

  React.useEffect(() => {
    if (getEnv(ConfigParam.DISABLE_PUBLIC_VIEW, "") === "true") {
      Routing.transitionTo(Routes.login);
    }
    const handleResize = (): void => {
      if (Utils.isDesktopView() !== desktopViewRef.current) {
        dispatch(changeView());
      }
    };
    window.addEventListener("resize", handleResize, false);
    dispatch(loadConfiguration());
    dispatch(loadTermStates());
    return () => window.removeEventListener("resize", handleResize, false);
  }, [dispatch]);

  const isDashboardRoute = location.pathname === Routes.publicDashboard.path;

  return (
    <div className={classNames("app-container", "relative")}>
      {loading && <Mask />}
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
                className={classNames("bg-white", "navbar-top", "d-flex")}
              >
                <Nav navbar={true} className="nav-search">
                  <NavbarSearch navbar={true} />
                </Nav>
                <Nav navbar={true} className="nav-menu-user flex-row-reverse">
                  <NavItem>
                    <Link
                      to={PUBLIC_LOGIN_ROUTE.path}
                      className="text-dark mx-3"
                      title={i18n("public.nav.user")}
                    >
                      <FaUserSlash className="user-icon" />
                    </Link>
                  </NavItem>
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
            <Switch>
              <BreadcrumbRoute
                title={i18n("main.nav.vocabularies")}
                path={Routes.publicVocabularies.path}
                component={VocabularyManagementRoute}
              />
              <BreadcrumbRoute
                title={i18n("main.nav.search")}
                path={Routes.publicSearch.path}
                component={AdvancedSearch}
              />
              <Route component={Dashboard} />
            </Switch>
          </Container>
        </div>
        <Footer authenticated={false} sidebarExpanded={sidebarExpanded} />
      </div>
    </div>
  );
};

export default MainView;
