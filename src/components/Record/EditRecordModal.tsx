import { Button, Form, Modal } from "react-bootstrap"
import type { IndividualRecord } from "./types"
import { useState } from "react"

interface Props {
  data: IndividualRecord
  onSave?: (e: IndividualRecord) => void;
  className?: string;
}

const EditRecordModal = ({ data, onSave, className }: Props) => {
  const [currentData, setCurrentData] = useState<IndividualRecord>(data);
  const [showModal, setShowModal] = useState(false);
  const handleClose = () => setShowModal(false);
  const handleOpen = () => setShowModal(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setCurrentData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  const handleSave = () => {
    if (onSave) {
      onSave(currentData);
    }

    console.log(currentData);
    handleClose();
  }

  const handleCancel = () => {
    setCurrentData(data);
    handleClose();
  }



  return (
    <>
      <Button className={className} variant="primary" size="sm" onClick={handleOpen}>
        <i className="bi bi-pencil-square"></i>
      </Button>
      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Information</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="Id">
              <Form.Label>Employee Id</Form.Label>
              <Form.Control
                name="employeeId"
                type="text"
                placeholder="Input employee id here."
                value={currentData.employeeId}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
            <div className="row">
              <div className="col">
                <Form.Group className="mb-3" controlId="employeeFirstName">
                  <Form.Label>Employee First Name</Form.Label>
                  <Form.Control
                    name="employeeFirstName"
                    type="text"
                    placeholder="Input employee firstname here."
                    value={currentData.employeeFirstName}
                    onChange={handleChange}
                    autoFocus
                  />
                </Form.Group>

              </div>
              <div className="col">
                <Form.Group className="mb-3" controlId="employeeLastName">
                  <Form.Label>Employee Last Name</Form.Label>
                  <Form.Control
                    name="employeeLastName"
                    type="text"
                    placeholder="Input employee last name here."
                    value={currentData.employeeLastName}
                    onChange={handleChange}
                    autoFocus
                  />
                </Form.Group>
              </div>
            </div>
            <div className="row">
              <div className="col mt-auto">
                <Form.Group className="mb-3" controlId="baseSalary">
                  <Form.Label>Employee Base Salary</Form.Label>
                  <Form.Control
                    name="baseSalary"
                    type="number"
                    placeholder="Input base salary here."
                    value={currentData.baseSalary}
                    onChange={handleChange}
                    autoFocus
                  />
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group className="mb-3" controlId="hoursGarnered">
                  <Form.Label>Employee Hours Garnered</Form.Label>
                  <Form.Control
                    name="hoursGarnered"
                    type="number"
                    placeholder="Input hours garnered here."
                    value={currentData.hoursGarnered}
                    onChange={handleChange}
                    autoFocus
                  />
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group className="mb-3" controlId="hoursLate">
                  <Form.Label>Employee Hours Garnered</Form.Label>
                  <Form.Control
                    name="hoursLate"
                    type="number"
                    placeholder="Input hours of late here."
                    value={currentData.hoursLate}
                    onChange={handleChange}
                    autoFocus
                  />
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group className="mb-3" controlId="hoursOvertime">
                  <Form.Label>Employee Hours Overtime</Form.Label>
                  <Form.Control
                    name="hoursOvertime"
                    type="number"
                    placeholder="Input hours of overtime here."
                    value={currentData.hoursOvertime}
                    onChange={handleChange}
                    autoFocus
                  />
                </Form.Group>
              </div>
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCancel}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default EditRecordModal