import { Button, Form, Modal } from "react-bootstrap"
import type { Record } from "../types"
import { useState } from "react";

interface Props {
  data: Record
  onSave?: (e: Record) => boolean; 
}

const EditInformationModal = (props: Props) => {
  const [data, setData] = useState(props.data);
  const [show, setShow] = useState(false);

  const handleOpen = () => setShow(true);
  const handleCancel = () => {
    setData(props.data);
    setShow(false);
  }

  const handleSave = () => {
    let isValid;
    if (props.onSave) isValid = props.onSave(data);
    if(isValid) setShow(false);
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    
    setData((prev) => ({
      ...prev,
      [name]: 
        name === 'endDate' ||
        name === 'startDate' ? new Date(value)
          : value
    }));
  }


  return (
    <>
      <Button className="me-1" variant='primary' onClick={handleOpen}>Edit Information</Button>
      <Modal show={show} onHide={handleCancel} backdrop="static">
        <Modal.Header closeButton>
          <Modal.Title>Edit Information</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="editName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                type="text"
                placeholder="Input Name Here"
                value={data.name}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="editStartDate">
              <Form.Label>Start Date</Form.Label>
              <Form.Control
                name="startDate"
                type="date"
                value={data.startDate.toISOString().split('T')[0]}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="editEndDate">
              <Form.Label>End Date</Form.Label>
              <Form.Control
                name="endDate"
                type="date"
                value={data.endDate.toISOString().split('T')[0]}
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

export default EditInformationModal