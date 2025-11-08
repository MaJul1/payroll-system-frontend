import { useContext, useEffect } from "react";
import {SidebarContext} from "../context/SidebarContext";

const AdjustmentPage = () => {
  const {setActive} = useContext(SidebarContext);
  
  useEffect(() => {
    setActive('adjustment');
  }, []);

  return (
    <div>AdjustmentPage</div>
  )
}

export default AdjustmentPage