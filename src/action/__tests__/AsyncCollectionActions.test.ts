import configureMockStore from "redux-mock-store";
import thunk from "redux-thunk";
import { CanceledError } from "axios";
import { vi } from "vitest";
import TermItState from "../../model/TermItState";
import Ajax from "../../util/Ajax";
import VocabularyUtils from "../../util/VocabularyUtils";
import { ThunkDispatch } from "../../util/Types";
import ActionType from "../ActionType";
import AsyncActionStatus from "../AsyncActionStatus";
import { loadVocabularySkosCollections } from "../AsyncCollectionActions";

vi.mock("../../util/Routing");

const mockStore = configureMockStore<TermItState>([thunk]);

describe("loadSkosCollections", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("does not publish an error when the real Ajax request is aborted", async () => {
    const store = mockStore(new TermItState());
    const controller = new AbortController();
    const request = (store.dispatch as ThunkDispatch)(
      loadVocabularySkosCollections(
        VocabularyUtils.create("http://example.com/vocabularies/test"),
        "",
        "en",
        { page: 0, size: 10 },
        controller.signal
      )
    );
    controller.abort();

    await request;

    expect(store.getActions().map((a) => [a.type, a.status])).toEqual([
      [ActionType.LOAD_VOCABULARY_COLLECTIONS, AsyncActionStatus.REQUEST],
      [ActionType.LOAD_VOCABULARY_COLLECTIONS, AsyncActionStatus.FAILURE],
    ]);
  });

  it.each([
    { error: new CanceledError("canceled"), publishesMessage: false },
    { error: new Error("Request failed"), publishesMessage: true },
  ])(
    "handles $error.message with publishesMessage=$publishesMessage",
    async ({ error, publishesMessage }) => {
      vi.spyOn(Ajax, "getResponse").mockRejectedValue(error);
      const store = mockStore(new TermItState());

      await (store.dispatch as ThunkDispatch)(
        loadVocabularySkosCollections(
          VocabularyUtils.create("http://example.com/vocabularies/test"),
          "",
          "en",
          { page: 0, size: 10 },
          new AbortController().signal
        )
      );

      expect(store.getActions()).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            type: ActionType.LOAD_VOCABULARY_COLLECTIONS,
            status: AsyncActionStatus.REQUEST,
          }),
          expect.objectContaining({
            type: ActionType.LOAD_VOCABULARY_COLLECTIONS,
            status: AsyncActionStatus.FAILURE,
          }),
        ])
      );
      expect(
        store.getActions().some((a) => a.type === ActionType.PUBLISH_MESSAGE)
      ).toBe(publishesMessage);
    }
  );
});
