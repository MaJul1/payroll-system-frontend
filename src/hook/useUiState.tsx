import { useContext } from "react";
import { UiStateContext } from "../context/UiStateContext";

export function useUiState() {
  const {setIsError, setIsLoading }= useContext(UiStateContext);
  setIsLoading(true);

  const loadingFinished = () => {
    setIsLoading(false);
  }

  const setError = () => {
    setIsError(true);
  };

  return {loadingFinished, setError};
}