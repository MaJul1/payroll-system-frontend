import { Button } from "react-bootstrap"
import type { IndividualRecord } from "../../types"
import { useState } from "react"
import EmployeeRecordModal from "./EmployeeRecordModal";

interface Props {
  data: IndividualRecord
  onSave?: (e: IndividualRecord) => void;
  className?: string;
}

const EditEmployeeRecordModal = ({ data, onSave, className }: Props) => {
  const [show, setShow] = useState(false);

  const handleOpen = () => {
    setShow(true);
  }

  const handleCancel = () => {
    setShow(false);
  }

  const handleSave = (e: IndividualRecord) => {
    if (onSave) onSave(e);
    setShow(false);
  }

  return (
    <>
      <Button className={className} variant="primary" size="sm" onClick={handleOpen}>
        <i className="bi bi-pencil-square"></i>
      </Button>
      <EmployeeRecordModal
        headingName="Edit Employee Record"
        data={data}
        show={show}
        handleSave={handleSave} 
        handleOpen={handleOpen} 
        handleCancel={handleCancel}
      ></EmployeeRecordModal>
    </>
  )
}

export default EditEmployeeRecordModal