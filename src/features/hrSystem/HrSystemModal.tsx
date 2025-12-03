import { Form, Modal, Table } from "react-bootstrap";
import type { Employee } from "../../services/integration/types/employees";
import { useEffect, useState } from "react";
import type { Attendance } from "../../services/integration/types/attendance";

interface Props {
  value: Employee;
  show?: boolean;
}

const HrSystemModal = ({ value, show }: Props) => {
  const [currentEmployee, setEmployee] = useState(value);
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  useEffect(() => {
    setEmployee(value);
  }, [value]);

  return (
    <Modal show={show} size="lg">
      <Modal.Header>{value.id}</Modal.Header>
      <Modal.Body>
        <Table>
          <thead>
            <tr>
              <th></th>
            </tr>
          </thead>
        </Table>
      </Modal.Body>
    </Modal>
  );
};

export default HrSystemModal;
