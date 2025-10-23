import ButtonComp from "../components/Button"
import RecordBox from "../components/Box/RecordBox"
import { useNavigate } from "react-router-dom"
import { Button, Form, Modal } from "react-bootstrap";
import { useState } from "react";

const Record = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const addRecordButtonClickHandler = () => {
    navigate('/record/add-record');
  }

  const importFromHRButtonClickHanlder = () => {
    navigate('/record/import');
  }

  return (
    <>
      <h3>Record</h3>
      <hr />
      <div className="d-flex mb-3">
        <div className="me-1">
          <ButtonComp name="Add Record" color="primary" onClick={handleShow}></ButtonComp>
        </div>
        <div>
          <ButtonComp name="Import from HR" color="primary" onClick={importFromHRButtonClickHanlder}></ButtonComp>
        </div>
      </div>
      <div className="row row-cols-3">
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Record Name</Form.Label>
              <Form.Control type="email" placeholder="Input name here" />
            </Form.Group>
          </Form></Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Record