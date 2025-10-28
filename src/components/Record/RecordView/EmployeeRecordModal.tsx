import { Button, Form, Modal } from "react-bootstrap"
import type { IndividualRecord } from "../types"
import { useState } from "react";

interface Props {
  data?: IndividualRecord;
  show: boolean;
  handleSave?: (e: IndividualRecord) => void;
  handleOpen?: () => void;
  handleCancel?: () => void;
}

const defaultData: IndividualRecord = {
  id: '',
  employeeId: "",
  employeeFirstName: "",
  employeeLastName: "",
  baseSalary: 0,
  hoursGarnered: 0,
  hoursLate: 0,
  hoursOvertime: 0
}

const EmployeeRecordModal = (props: Props) => {
  const [data, setData] = useState<IndividualRecord>(props.data ?? defaultData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    if (props.handleSave) props.handleSave(data)
  };

  const handleCancel = () => {
    setData(props.data ?? defaultData);
    if (props.handleCancel) props.handleCancel();
  }

  return (
    <>
      <Modal show={props.show} onHide={props.handleCancel} size="lg" backdrop="static">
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
                value={data.employeeId}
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
                    value={data.employeeFirstName}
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
                    value={data.employeeLastName}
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
                    value={data.baseSalary}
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
                    value={data.hoursGarnered}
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
                    value={data.hoursLate}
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
                    value={data.hoursOvertime}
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

export default EmployeeRecordModal