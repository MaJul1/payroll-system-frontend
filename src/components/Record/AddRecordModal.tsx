import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap"
import type { IndividualRecord } from "./types";
import RecordModal from "./RecordModal";

const AddRecordModal = () => {
  const [showModal, setShowModal] = useState(false);

  const handleOpen = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const handleSave = (e: IndividualRecord) => {
    console.log(e);
    handleClose();
  }


  return (
    <>
      <Button variant="primary" onClick={handleOpen}>Add Record</Button>
      <RecordModal 
        show={showModal} 
        handleOpen={handleOpen} 
        handleCancel={handleClose} 
        handleSave={handleSave}
      ></RecordModal>
    </>
  )
}

export default AddRecordModal