import { useContext, useEffect } from "react"
import { SidebarContext } from "../context/SidebarContext"

const HomePage = () => {
  const {setActive} = useContext(SidebarContext);

  useEffect(() => {
    setActive('home');
  }, []);

  return (
    <div>HomePage</div>
  )
}

export default HomePage