import { applyMiddleware, createStore, Middleware } from "redux";
import thunk, { ThunkMiddleware } from "redux-thunk";
import TermItReducers from "../reducer/TermItReducers";
import { composeWithDevTools } from "@redux-devtools/extension";
import TermItState from "../model/TermItState";

const middlewares: Middleware[] = [thunk as ThunkMiddleware];

if (process.env.NODE_ENV === "development") {
  // Lazy import keeps redux-logger out of the production bundle
  const { createLogger } = await import("redux-logger");
  middlewares.push(
    createLogger({
      stateTransformer: (state: TermItState) => {
        return TermItState.toLoggable(state);
      },
    }) as Middleware
  );
}

const TermItStore = createStore(
  TermItReducers,
  composeWithDevTools(applyMiddleware(...middlewares))
);

export default TermItStore;
