import { useContext, useEffect } from "react"
import { SidebarContext } from "../context/SidebarContext"

const RecordPage = () => {
  const {setActive} = useContext(SidebarContext);

  useEffect(() => {
    setActive('record');
  }, []);

  return (
    <div>RecordPage</div>
  )
}

export default RecordPage