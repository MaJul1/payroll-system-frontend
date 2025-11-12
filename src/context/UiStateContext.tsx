import { createContext, useState } from "react";
import LoadingFetchingDataMessage from "../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../components/ErrorFetchingDataMessage";

type UiStateContextType = {
  setIsLoading: (e: boolean) => void;
  setIsError: (e: boolean) => void;
};

export const UiStateContext = createContext<UiStateContextType>({
  setIsLoading: () => {},
  setIsError: () => {}
});

export const UiStateContextProvider = ({children}: {children: React.ReactNode}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  return (
    <UiStateContext.Provider value={{setIsLoading, setIsError}}>
      {(isLoading && !isError) && <LoadingFetchingDataMessage></LoadingFetchingDataMessage>}
      {(!isLoading && !isError && children)}
      {(isError) && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </UiStateContext.Provider>
  );
}
