import { useState } from 'react';
import { Button, Form, Table } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom'
import type { EmployeeRecord, Record } from '../types';
import AddEmployeeRecordModal from './EmployeeRecordModal/AddEmployeeRecordModal';
import EditEmployeeRecordModal from './EmployeeRecordModal/EditEmployeeRecordModal';
import EditInformationModal from './EditInformationModal';
import { RecordData } from '../../SampleData';

type Params = {
  id: string;
}

const RecordViewPage = () => {
  const { id } = useParams<Params>();
  console.log(id);
  const [currentData, setCurrentData] = useState<Record>(RecordData);
  const navigate = useNavigate();

  //Edit Information States
  const handleInformationEditSave = (e: Record) => {
    if (!e.name.trim()) {
      alert('Name is required.');
      return false;
    }

    if (isNaN(e.startDate.getTime()) || isNaN(e.endDate.getTime())) {
      alert('Invalid Date');
      return false;
    }

    if (e.startDate > e.endDate) {
      alert('Start date cannot be after end date.');
      return false;
    }

    setCurrentData(prev => ({
      ...prev,
      name: e.name,
      startDate: e.startDate,
      endDate: e.endDate
    }));

    return true;
  }

  const handleEmployeeRecordEditSave = (e: EmployeeRecord) => {
    setCurrentData((prev) => ({
      ...prev,
      records: prev.records.map((r) =>
        r.id === e.id
          ? { ...r, ...e }
          : r),
    }));
  };

  const handleOnDeleteRecord = () => {
    if (confirm('Are you sure you want to delete this record?')) {
      navigate('/record');
    }
  }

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
        <Button variant="primary" className='me-1'>Process and Add to Ledger</Button>
        <EditInformationModal data={currentData} onSave={handleInformationEditSave}></EditInformationModal>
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
            <th>Hourly Rate</th>
            <th>Regular Hours</th>
            <th>Overtime Hours</th>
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
              <td>{item.hourlyRate}</td>
              <td>{item.hoursGarnered}</td>
              <td>{item.hoursOvertime}</td>
              <td>
                <EditEmployeeRecordModal data={item} className='me-1' onSave={handleEmployeeRecordEditSave}></EditEmployeeRecordModal>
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
    </>
  )
}

export default RecordViewPage