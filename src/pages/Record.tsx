import ButtonComp from "../components/Button"
import RecordBox from "../components/Box/RecordBox"
import { useNavigate } from "react-router-dom"
import { Button, Form, Modal } from "react-bootstrap";
import { useState } from "react";

const Record = () => {
  const [showAddRecordModal, setShowAddRecordModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [newRecordName, setNewRecordName] = useState('');
  const [importStartDate, setImportStartDate] = useState('');
  const [importEndDate, setImportEndDate] = useState('');

  const handleAddRecordModalClose = () => setShowAddRecordModal(false);
  const handleAddRecordModalShow = () => setShowAddRecordModal(true);
  const handleImportModalClose = () => setShowImportModal(false);
  const handleImportModalShow = () => setShowImportModal(true);

  const onClickSaveNewRecord = () => {
    console.log(newRecordName);
    handleAddRecordModalClose();
  }

  const onClickImportRecord = () => {
    console.log(importStartDate);
    console.log(importEndDate);
    handleImportModalClose();
  }

  return (
    <>
      <h3>Record</h3>
      <hr />
      <div className="d-flex mb-3">
        <div className="me-1">
          <ButtonComp name="Add Record" color="primary" onClick={handleAddRecordModalShow}></ButtonComp>
        </div>
        <div>
          <ButtonComp name="Import from HR" color="primary" onClick={handleImportModalShow}></ButtonComp>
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

      <Modal show={showAddRecordModal} onHide={handleAddRecordModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="AddRecordModalName">
              <Form.Label>Record Name</Form.Label>
              <Form.Control type="text" placeholder="Input name here" value={newRecordName} onChange={(e) => { setNewRecordName(e.currentTarget.value) }} />
            </Form.Group>
          </Form></Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleAddRecordModalClose}>
            Close
          </Button>
          <Button variant="primary" onClick={onClickSaveNewRecord}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showImportModal} onHide={handleAddRecordModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>Import Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="ImportModalStartDate">
              <Form.Label>Start Date</Form.Label>
              <Form.Control type="date" placeholder="Input name here" value={importStartDate} onChange={(e) => { setImportStartDate(e.currentTarget.value) }} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="ImportModalEndDate">
              <Form.Label>End Date</Form.Label>
              <Form.Control type="date" value={importEndDate} onChange={(e) => { setImportEndDate(e.currentTarget.value) }} />
            </Form.Group>
            </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleImportModalClose}>
            Close
          </Button>
          <Button variant="primary" onClick={onClickImportRecord}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Record