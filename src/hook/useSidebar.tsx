import { useContext, useEffect } from "react";
import {
  SidebarContext,
  type SidebarItemTypes,
} from "../context/SidebarContext";

export function useSidebar(e: SidebarItemTypes) {
  const { setActive } = useContext(SidebarContext);

  useEffect(() => {
    setActive(e);
  }, [e, setActive]);
}
