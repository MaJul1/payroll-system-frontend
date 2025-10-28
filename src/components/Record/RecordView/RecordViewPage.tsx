import { useState } from 'react';
import { Button, Form, Modal, Table } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom'
import type { IndividualRecord, Record } from './types';
import AddEmployeeRecordModal from './AddEmployeeRecordModal';
import EditEmployeeRecordModal from './EditEmployeeRecordModal';

type Params = {
  id: string;
}



const sampleRecordViewData: Record = {
  id: "rec-001",
  name: "October 2025 Payroll",
  startDate: new Date("2025-10-01"),
  endDate: new Date("2025-10-31"),
  createdDate: new Date("2025-10-26"),
  status: "pending",
  records: [
    {
      id: "emp-rec-001",
      employeeId: "E-1001",
      employeeFirstName: "John",
      employeeLastName: "Doe",
      baseSalary: 30000,
      hoursGarnered: 160,
      hoursLate: 2.5,
      hoursOvertime: 6
    },
    {
      id: "emp-rec-002",
      employeeId: "E-1002",
      employeeFirstName: "Jane",
      employeeLastName: "Smith",
      baseSalary: 32000,
      hoursGarnered: 168,
      hoursLate: 1,
      hoursOvertime: 4
    },
    {
      id: "emp-rec-003",
      employeeId: "E-1003",
      employeeFirstName: "Carlos",
      employeeLastName: "Reyes",
      baseSalary: 28000,
      hoursGarnered: 150,
      hoursLate: 3,
      hoursOvertime: 10
    }
  ]
};


const RecordViewPage = () => {
  const { id } = useParams<Params>();
  const [currentData, setCurrentData] = useState<Record>(sampleRecordViewData);
  const navigate = useNavigate();

  //Edit Information States
  const [showEditInformationModal, setShowEditInformationModal] = useState(false);
  const [editName, setEditName] = useState(currentData.name);
  const [editStartDate, setEditStartDate] = useState(currentData.startDate);
  const [editEndDate, setEditEndDate] = useState(currentData.endDate);
  const handleCloseEditInformationModal = () => setShowEditInformationModal(false);
  const handleShowEditInformationModal = () => setShowEditInformationModal(true);
  const handleEditInformationSave = () => {
    if (!editName.trim()) {
      alert('Name is required.');
      return;
    }

    if (isNaN(editStartDate.getTime()) || isNaN(editEndDate.getTime())) {
      alert('Invalid Date');
      return;
    }

    if (editStartDate > editEndDate) {
      alert('Start date cannot be after end date.');
      return;
    }

    setCurrentData(prev => ({
      ...prev,
      name: editName,
      startDate: editStartDate,
      endDate: editEndDate
    }));

    handleCloseEditInformationModal()
  }

  const handleEditInformationClose = () => {
    setEditEndDate(currentData.endDate);
    setEditName(currentData.name);
    setEditStartDate(currentData.startDate);

    handleCloseEditInformationModal();
  };

  const handleSaveIndividualRecordEdit = (e: IndividualRecord) => {
    setCurrentData((prev) => ({
      ...prev,
      records: prev.records.map((r) =>
      r.id === e.id 
      ? {...r, ...e}
      : r ),
    }));
  };

  const handleOnDeleteRecord = () => {
    if(confirm('Are you sure you want to delete this record?')) {
      navigate('/record');
    }
  }

  // Add Individual Record States

  return (
    <>
      <h3>Record View</h3>
      <hr />
      <h4>Information</h4>
      <div className='row row-col-3'>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordId">
            <Form.Label>Id</Form.Label>
            <Form.Control type="email" placeholder="Input name here" value={currentData.id} readOnly />
          </Form.Group>
        </div>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordName">
            <Form.Label>Name</Form.Label>
            <Form.Control type="email" placeholder="name@example.com" value={currentData.name} readOnly />
          </Form.Group>
        </div>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordStatus">
            <Form.Label>Status</Form.Label>
            <Form.Control type="email" placeholder="name@example.com" value={currentData.status} readOnly />
          </Form.Group>
        </div>
      </div>
      <div className='row row-col-3'>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordStartDate">
            <Form.Label>Start Date</Form.Label>
            <Form.Control type="date" placeholder="Input name here" value={currentData.startDate.toISOString().split("T")[0]} readOnly />
          </Form.Group>
        </div>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordEndDate">
            <Form.Label>End Date</Form.Label>
            <Form.Control type="date" placeholder="Input name here" value={currentData.endDate.toISOString().split("T")[0]} readOnly />
          </Form.Group>
        </div>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordCreatedDate">
            <Form.Label>Date Created</Form.Label>
            <Form.Control type="date" placeholder="Input name here" value={currentData.createdDate.toISOString().split("T")[0]} readOnly />
          </Form.Group>
        </div>
      </div>
      <div className='d-flex justify-content-end'>
        <Button className="me-1" variant='primary' onClick={handleShowEditInformationModal}>Edit Information</Button>
        <Button variant='danger' onClick={handleOnDeleteRecord}>Delete</Button>
      </div>
      <hr />
      <h4>Records</h4>
      <Table bordered size='sm' hover>
        <thead>
          <tr>
            <th>Id</th>
            <th>Employee Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Base Salary</th>
            <th>Hours Garnered</th>
            <th>Hours Late</th>
            <th>Hours Overtime</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentData.records.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.employeeId}</td>
              <td>{item.employeeFirstName}</td>
              <td>{item.employeeLastName}</td>
              <td>{item.baseSalary}</td>
              <td>{item.hoursGarnered}</td>
              <td>{item.hoursLate}</td>
              <td>{item.hoursOvertime}</td>
              <td>
                <EditEmployeeRecordModal data={item} className='me-1' onSave={handleSaveIndividualRecordEdit}></EditEmployeeRecordModal>
                <Button variant='danger' size='sm'>
                  <i className="bi bi-trash"></i>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className='d-flex justify-content-end'>
        <AddEmployeeRecordModal></AddEmployeeRecordModal>
      </div>

      {/* Edit Information Modal */}
      <Modal show={showEditInformationModal} onHide={handleCloseEditInformationModal}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Information</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="editName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Input Name Here"
                value={editName}
                onChange={e => setEditName(e.target.value)}
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="editStartDate">
              <Form.Label>Start Date</Form.Label>
              <Form.Control
                type="date"
                value={editStartDate.toISOString().split('T')[0]}
                onChange={e => setEditStartDate(new Date(e.target.value))}
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="editEndDate">
              <Form.Label>End Date</Form.Label>
              <Form.Control
                type="date"
                value={editEndDate.toISOString().split('T')[0]}
                onChange={e => setEditEndDate(new Date(e.target.value))}
                autoFocus
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleEditInformationClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleEditInformationSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Add Record Modal */}
    </>
  )
}

export default RecordViewPage