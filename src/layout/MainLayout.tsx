import { Button } from "react-bootstrap"
import Sidebar from "../components/sidebar/Sidebar"
import { useState } from "react";

const MainLayout = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  
  return (
    <>
      <Button variant="primary" onClick={() => setShow(true)}>Show Sidebar</Button>
      <Sidebar show={show} onClose={handleClose}></Sidebar>
    </>
  )
}

export default MainLayout