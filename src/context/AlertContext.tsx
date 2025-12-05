import { createContext, useState } from "react";
import { AlertModal } from "../components/AlertModal";

type AlertContextType = {
  setMessage: (e: string) => void;
  setShowAlert: (e: boolean) => void;
};

export const AlertContext = createContext<AlertContextType>({
  setMessage: () => {},
  setShowAlert: () => {}
});

export const AlertContextProvider = ({children} : {children: React.ReactNode}) => {
  const [showAlert, setShowAlert] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <AlertContext.Provider value={{setMessage, setShowAlert}}>
      <AlertModal text={message} show={showAlert} onClose={() => setShowAlert(false)}></AlertModal>
      {children}
    </AlertContext.Provider>
  )
}