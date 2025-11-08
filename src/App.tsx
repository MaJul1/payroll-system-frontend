import { useState } from "react"
import Sidebar from "./components/sidebar/Sidebar"
import { Button } from "react-bootstrap";

const App = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  return (
    <>
      <Button variant="primary" onClick={() => setShow(true)}>Show Sidebar</Button>
      <Sidebar show={show} onClose={handleClose}></Sidebar>
    </>
  )
}

export default App