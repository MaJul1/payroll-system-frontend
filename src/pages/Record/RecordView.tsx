import { Form, Table } from 'react-bootstrap';
import { useParams } from 'react-router-dom'

type Params = {
  id: string;
}

interface RecordViewData {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  createdDate: Date;
  status?: 'pending' | 'added';
  records: {
    id: string;
    employeeId: string;
    employeeFirstName: string;
    employeeLastName: string;
    baseSalary: number;
    hoursGarnered: number;
    hoursLate: number;
    hoursOvertime: number;
  }[];
}

const sampleRecordViewData: RecordViewData = {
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


const RecordView = () => {
  const { id } = useParams<Params>();

  return (
    <>
      <h3>Record View</h3>
      <hr />
      <h4>Information</h4>
      <div className='row row-col-3'>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordId">
            <Form.Label>Id</Form.Label>
            <Form.Control type="email" placeholder="Input name here" value={sampleRecordViewData.id} readOnly />
          </Form.Group>
        </div>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordName">
            <Form.Label>Name</Form.Label>
            <Form.Control type="email" placeholder="name@example.com" value={sampleRecordViewData.name} readOnly />
          </Form.Group>
        </div>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordStatus">
            <Form.Label>Status</Form.Label>
            <Form.Control type="email" placeholder="name@example.com" value={sampleRecordViewData.status} readOnly />
          </Form.Group>
        </div>
      </div>
      <div className='row row-col-3'>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordStartDate">
            <Form.Label>Start Date</Form.Label>
            <Form.Control type="date" placeholder="Input name here" value={sampleRecordViewData.startDate.toISOString().split("T")[0]} readOnly />
          </Form.Group>
        </div>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordEndDate">
            <Form.Label>End Date</Form.Label>
            <Form.Control type="date" placeholder="Input name here" value={sampleRecordViewData.endDate.toISOString().split("T")[0]} readOnly />
          </Form.Group>
        </div>
        <div className='col'>
          <Form.Group className="mb-3" controlId="recordCreatedDate">
            <Form.Label>Date Created</Form.Label>
            <Form.Control type="date" placeholder="Input name here" value={sampleRecordViewData.createdDate.toISOString().split("T")[0]} readOnly />
          </Form.Group>
        </div>

      </div>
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
          </tr>
        </thead>
        <tbody>
          {sampleRecordViewData.records.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.employeeId}</td>
              <td>{item.employeeFirstName}</td>
              <td>{item.employeeLastName}</td>
              <td>{item.baseSalary}</td>
              <td>{item.hoursGarnered}</td>
              <td>{item.hoursLate}</td>
              <td>{item.hoursOvertime}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  )
}

export default RecordView