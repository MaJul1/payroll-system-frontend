import { createContext, useState } from "react";

export type SidebarItemTypes =
  | "home"
  | "ledger"
  | "adjustment"
  | "account"
  | "record"
  | "archive"
  | "hrsystem";

type SidebarContextType = {
  active?: SidebarItemTypes;
  setActive: (type: SidebarItemTypes) => void;
};

export const SidebarContext = createContext<SidebarContextType>({
  active: undefined,
  setActive: () => {},
});

const SidebarContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [activeTheme, setActiveTheme] = useState<SidebarItemTypes>("home");
  const handleSetActiveTheme = (e: SidebarItemTypes) => {
    setActiveTheme(e);
  };

  return (
    <SidebarContext.Provider
      value={{ active: activeTheme, setActive: handleSetActiveTheme }}
    >
      {children}
    </SidebarContext.Provider>
  );
};

export default SidebarContextProvider;
