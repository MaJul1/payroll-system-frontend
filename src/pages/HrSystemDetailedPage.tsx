import { useEffect, useState } from "react";
import { useSidebar } from "../hook/useSidebar";
import type { Employee } from "../services/integration/types/employees";
import { useNavigate, useParams } from "react-router-dom";
import { getEmployeeById } from "../services/integration/employee/getEmployeeById";
import LoadingFetchingDataMessage from "../components/LoadingFetchingDataMessage";
import { getAttendanceByEmployeeId } from "../services/integration/attendance/getAttendanceByEmployeeId";
import { type Attendance } from "../services/integration/types/attendance";
import { Button, Form, Modal, Table } from "react-bootstrap";
import { formatDateString } from "../utility/toStringDateConverter";
import { firestoreTimestampToDate } from "../utility/firestampFormatConverter";
import LoadingButton from "../components/LoadingButton";
import { addRecord } from "../services/record/addRecord";
import { toPeso } from "../utility/currencyFormatHelper";
import Back from "../components/Back";

const HrSystemDetailedPage = () => {
  useSidebar("hrsystem");

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [employee, setEmployee] = useState<Employee>({} as Employee);

  const [showFilterModal, setShowFilterModal] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const { id } = useParams<{ id: string }>();
  const currentId = id ?? "";
  const navigate = useNavigate();

  const [isAddToRecordLoading, setIsAddToRecordLoading] = useState(false);

  const fetchApi = async () => {
    setIsLoading(true);
    const employeeResponse = await getEmployeeById(currentId);

    if (
      employeeResponse.isSuccessful == false ||
      employeeResponse.value == null
    )
      navigate("/not-found");

    const attendanceResponse = await getAttendanceByEmployeeId(
      employeeResponse.value?.id!,
      (startDate == '') ? undefined : new Date(startDate),
      (endDate == '') ? undefined : new Date(endDate)
    );

    if (attendanceResponse.isSuccessful) {
      setEmployee(employeeResponse.value!);
      setAttendance(attendanceResponse.value);
      setIsLoading(false);
    } else {
      setIsError(true);
    }

    console.log("Employee");
    console.log(employeeResponse.value);
    console.log("Attendance");
    console.log(attendanceResponse.value);
  };

  const handleSaveModal = async () => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getDate()) || isNaN(end.getDate())) {
      alert('Both start date and end date inputs are required.');
      return;
    }

    if(start > end) {
      alert('Start date should be on or before end date.');
      return;
    }

    fetchApi();
  }

  const hanldeAddToRecord = async () => {
    if (isAddToRecordLoading) return;

    if (attendance.length == 0) {
      alert('Atleast one attendance required');
      setShowFilterModal(false);
      return;
    }
    
    setIsAddToRecordLoading(true);

    const result = await addRecord(employee, attendance);

    if (result.isSuccessful) {
      navigate("/record");
    } else {
      setIsAddToRecordLoading(false);
      alert('Unable to add to record.');
    }
  }

  useEffect(() => {
    fetchApi();
  }, []);

  return (
    <>
      <Modal show={showFilterModal} onHide={() => setShowFilterModal(false)}>
        <Modal.Header><h4>Filter Attendance</h4></Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Start Date</Form.Label>
            <Form.Control type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} ></Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>End Date</Form.Label>
            <Form.Control type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} ></Form.Control>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleSaveModal}>Save</Button>
          <Button variant="secondary" onClick={() => setShowFilterModal(false)}>Cancel</Button>
        </Modal.Footer>
      </Modal>
      {isLoading && !isError && (
        <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
      )}
      {!isLoading && !isError && (
        <>
        <div className="d-flex gap-3">
          <Back></Back>
          <h3>{employee?.firstName + "'s Information"}</h3>
        </div>
          <hr />
          <div className="mb-3">
            <div className="row mb-3">
              <div className="col">
                <Form.Group>
                  <Form.Label>Id</Form.Label>
                  <Form.Control value={employee?.id} disabled></Form.Control>
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group>
                  <Form.Label>First Name</Form.Label>
                  <Form.Control
                    value={employee?.firstName}
                    disabled
                  ></Form.Control>
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group>
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control
                    value={employee?.lastName}
                    disabled
                  ></Form.Control>
                </Form.Group>
              </div>
            </div>{" "}
            <div className="row">
              <div className="col">
                <Form.Group>
                  <Form.Label>hourlyRate</Form.Label>
                  <Form.Control
                    value={toPeso(employee.hourlyRate)}
                    disabled
                  ></Form.Control>
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control value={employee?.email} disabled></Form.Control>
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group>
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    value={employee?.phoneNumber}
                    disabled
                  ></Form.Control>
                </Form.Group>
              </div>
            </div>
          </div>
          <div>
            <div className="d-flex mb-3">
              <h3 className="me-auto">Attendance</h3>
              <LoadingButton onClick={hanldeAddToRecord} isLoading={isAddToRecordLoading}>
                Add Filtered Attendance to Record
              </LoadingButton>
              <Button className="ms-3">
                <i className="bi bi-archive" onClick={() => setShowFilterModal(true)}></i>
              </Button>
            </div>
            <Table bordered>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Accumulated Hours</th>
                  <th>Late</th>
                  <th>Overtime</th>
                </tr>
              </thead>
              <tbody>
                {attendance.length == 0 && (
                  <tr>
                    <td colSpan={4} className="text-center">
                      No Attendance Found
                    </td>
                  </tr>
                )}
                {attendance.map((a, indx) => (
                  <tr key={indx}>
                    <td>
                      {formatDateString(firestoreTimestampToDate(a.date))}
                    </td>
                    <td>{Math.round(a.hoursWorked)}</td>
                    <td>{Math.round(a.lateMinutes / 60)}</td>
                    <td>{Math.round(a.overtimeHours)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </>
      )}
    </>
  );
};

export default HrSystemDetailedPage;
