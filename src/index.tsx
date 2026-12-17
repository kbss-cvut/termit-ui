import { createRoot } from "react-dom/client";
import {
  ensureLocaleLoaded,
  preloadLocales,
  resolvePreferredLanguageCode,
} from "./util/IntlUtil";
import "./index.scss";
import * as serviceWorker from "./serviceWorker";
import TimeAgo from "javascript-time-ago";
import timeagoEn from "javascript-time-ago/locale/en";
import timeagoCs from "javascript-time-ago/locale/cs";
import timeagoDe from "javascript-time-ago/locale/de";
import { setUseWhatChange } from "@simbathesailor/use-what-changed";

// Load locales for the TimeAgo library
TimeAgo.addLocale(timeagoEn);
TimeAgo.addLocale(timeagoCs);
TimeAgo.addLocale(timeagoDe);

setUseWhatChange(process.env.NODE_ENV === "development");

const container = document.getElementById("root") as HTMLElement;
const root = createRoot(container);

// Load the preferred locale's messages before the redux store (created while
// importing App) computes its initial intl state
ensureLocaleLoaded(resolvePreferredLanguageCode()).then(async () => {
  const App = (await import("./App")).default;
  root.render(<App />);
  // Fetch remaining locales in the background so that switching languages
  // does not have to wait for their download
  preloadLocales();
});

serviceWorker.unregister();
