import { useContext } from "react";
import { AlertContext } from "../context/AlertContext";

export function useAlert(e: string) {
  const context = useContext(AlertContext);

  context.setMessage(e);
  context.setShowAlert(true);
}
