import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

const ReadingListContext = createContext();

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      return [...state, action.payload];

    case "REMOVE_BOOK":
      return state.filter(
        (book) => book.id !== action.payload
      );

    case "CLEAR_LIST":
      return [];

    default:
      return state;
  }
}

export function ReadingListProvider({
  children,
}) {
  const [state, dispatch] = useReducer(
    readingListReducer,
    [],
    () => {
      const saved = localStorage.getItem(
        "readingList"
      );

      return saved ? JSON.parse(saved) : [];
    }
  );

  useEffect(() => {
    localStorage.setItem(
      "readingList",
      JSON.stringify(state)
    );
  }, [state]);

  return (
    <ReadingListContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  return useContext(
    ReadingListContext
  );
}