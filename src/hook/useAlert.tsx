import { useContext } from "react";
import { AlertContext } from "../context/AlertContext";

export function useAlert() {
  const context = useContext(AlertContext);

  function showAlert(e: string) {
    context.setMessage(e);
    context.setShowAlert(true);
  }

  return {showAlert};
}
