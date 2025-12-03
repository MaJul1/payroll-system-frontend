import { Button, Modal, Table } from "react-bootstrap";
import type { Employee } from "../../services/integration/types/employees";
import { useEffect, useState } from "react";
import type { Attendance } from "../../services/integration/types/attendance";
import { getAttendanceByEmployeeId } from "../../services/integration/attendance/getAttendanceByEmployeeId";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import { formatDateString } from "../../utility/toStringDateConverter";
import { firestoreTimestampToDate } from "../../utility/firestampFormatConverter";

interface Props {
  value: Employee;
  show?: boolean;
  onClose?: () => void;
}

const HrSystemModal = ({ value, show, onClose }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentEmployee, setEmployee] = useState(value);
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  const fetchData = async () => {
    setIsLoading(true);
    setEmployee(value);

    const result = await getAttendanceByEmployeeId(value.id);

    if (result.isSuccessful) {
      setIsLoading(false);
      setAttendance(result.value);
      return;
    } else {
      setIsError(true);
      return;
    }
  };

  useEffect(() => {
    fetchData();
  }, [value]);

  return (
    <Modal show={show} size="lg">
      <Modal.Header><h3>{currentEmployee.firstName + " Attendance"}</h3></Modal.Header>
      <Modal.Body>
        {isLoading && !isError && (
          <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
        )}
        {!isLoading && !isError && (
          <>
            <h4>Attendance</h4>
            <Table bordered>
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Date</th>
                  <th>Accumulated Hours</th>
                  <th>Overtime</th>
                  <th>Late</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((e, indx) => (<tr key={indx}>
                  <td>{e.id}</td>
                  <td>{formatDateString(firestoreTimestampToDate(e.date))}</td>
                  <td>{Math.round(e.hoursWorked)}</td>
                  <td>{Math.round(e.overtimeHours)}</td>
                  <td>{Math.round(e.lateMinutes / 60)}</td>
                </tr>))}
              </tbody>
            </Table>
          </>
        )}
        {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default HrSystemModal;
