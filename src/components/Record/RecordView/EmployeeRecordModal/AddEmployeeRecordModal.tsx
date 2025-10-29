import { useState } from "react";
import { Button } from "react-bootstrap"
import type { EmployeeRecord } from "../../types";
import EmployeeRecordModal from "./EmployeeRecordModal";

const AddEmployeeRecordModal = () => {
  const [showModal, setShowModal] = useState(false);

  const handleOpen = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const handleSave = (e: EmployeeRecord) => {
    console.log(e);
    handleClose();
  }


  return (
    <>
      <Button variant="primary" onClick={handleOpen}>Add Record</Button>
      <EmployeeRecordModal
        headingName="Add Employee Record" 
        show={showModal} 
        handleOpen={handleOpen} 
        handleCancel={handleClose} 
        handleSave={handleSave}
      ></EmployeeRecordModal>
    </>
  )
}

export default AddEmployeeRecordModal