import ButtonComp from "../components/Button"
import RecordBox from "../components/Box/RecordBox"
import { Button, Form, Modal } from "react-bootstrap";
import { useState } from "react";

interface RecordBoxData {
  id: string;
  name: string;
  numberOfRecord: number;
  dateStart: string;
  dateEnd: string;
};

//sample data

const recordData: RecordBoxData[] = [
  {id: '1', name: 'December-1 Records', numberOfRecord: 10, dateStart: 'December 1, 2025', dateEnd: 'December 15, 2025'},
  {id: '2', name: 'December-2 Records', numberOfRecord: 10, dateStart: 'December 16, 2025', dateEnd: 'December 31, 2025'},
  {id: '3', name: 'November-2 Records', numberOfRecord: 10, dateStart: 'November 1, 2025', dateEnd: 'November 15, 2025'}
]


const Record = () => {
  const [showAddRecordModal, setShowAddRecordModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [newRecordName, setNewRecordName] = useState('');
  const [importStartDate, setImportStartDate] = useState('');
  const [importEndDate, setImportEndDate] = useState('');
  const [importName, setImportName] = useState('');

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
        {recordData.map(item => (
        <div className="col mb-3" key={item.id}>
          <RecordBox id={item.id} numberOfRecords={item.numberOfRecord} name={item.name} dateStart={item.dateStart} dateEnd={item.dateEnd}></RecordBox>
        </div>
        ))}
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
            <Form.Group className="mb-3" controlId="ImportModalName">
              <Form.Label>Record Name</Form.Label>
              <Form.Control type="text" placeholder="Input name here" value={importName} onChange={(e) => {setImportName(e.target.value)}}></Form.Control>
            </Form.Group>
            <Form.Group className="mb-3" controlId="ImportModalStartDate">
              <Form.Label>Start Date</Form.Label>
              <Form.Control type="date" placeholder="Input start date here" value={importStartDate} onChange={(e) => { setImportStartDate(e.currentTarget.value) }} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="ImportModalEndDate">
              <Form.Label>End Date</Form.Label>
              <Form.Control type="date" placeholder="Input end date here" value={importEndDate} onChange={(e) => { setImportEndDate(e.currentTarget.value) }} />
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