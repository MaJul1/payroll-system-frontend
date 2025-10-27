import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap"


interface AddRecord {
  employeeId: string;
  employeeFirstName: string;
  employeeLastName: string;
  baseSalary: number;
  hoursGarnered: number;
  hoursLate: number;
  hoursOvertime: number;
}

const defaultData: AddRecord = {
  employeeId: '',
  employeeFirstName: '',
  employeeLastName: '',
  baseSalary: 0,
  hoursGarnered: 0,
  hoursLate: 0,
  hoursOvertime: 0
};


const AddRecordModal = () => {
  const [showModal, setShowModal] = useState(false);
  const handleOpen = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const [newData, setNewData] = useState<AddRecord>(defaultData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setNewData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  const handleCancel = () => {
    handleClose();
  }

  const handleSave = () => {
    console.log(newData);
    handleClose();
  }

  return (
    <>
      <Button variant="primary" onClick={handleOpen}>Add Record</Button>
      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="Id">
              <Form.Label>Employee Id</Form.Label>
              <Form.Control
                name="employeeId"
                type="text"
                placeholder="Input employee id here."
                value={newData.employeeId}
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
                    value={newData.employeeFirstName}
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
                    value={newData.employeeLastName}
                    onChange={handleChange}
                    autoFocus
                  />
                </Form.Group>
              </div>
            </div>
            <Form.Group className="mb-3" controlId="baseSalary">
              <Form.Label>Employee Base Salary</Form.Label>
              <Form.Control
                name="baseSalary"
                type="number"
                placeholder="Input base salary here."
                value={newData.baseSalary}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="hoursGarnered">
              <Form.Label>Employee Hours Garnered</Form.Label>
              <Form.Control
                name="hoursGarnered"
                type="number"
                placeholder="Input hours garnered here."
                value={newData.hoursGarnered}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="hoursLate">
              <Form.Label>Employee Hours Garnered</Form.Label>
              <Form.Control
                name="hoursLate"
                type="number"
                placeholder="Input hours of late here."
                value={newData.hoursLate}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="hoursOvertime">
              <Form.Label>Employee Hours Overtime</Form.Label>
              <Form.Control
                name="hoursOvertime"
                type="number"
                placeholder="Input hours of overtime here."
                value={newData.hoursOvertime}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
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

export default AddRecordModal