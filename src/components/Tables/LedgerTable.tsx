import { Button } from "react-bootstrap";
import "./LedgerTable.css";
import PaginationButton from "./PaginationButton";

const LedgerTable = () => {
  const totalPages = 10;
  const currentPage = 9;

  return (
    <>
      <div className="ledgerTableContainer table-responsive">
        <table className="ledgerTable table table-sm table-bordered">
          <thead>
            <tr>
              <th>Employee Id</th>
              <th>First Name</th>
              <th>Date Processed</th>
              <th>Gross Pay</th>
              <th>Deductions</th>
              <th>Net Pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>20,000 Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>20,000 Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>20,000 Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>20,000 Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>20,000 Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>20,000 Php</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="d-flex justify-content-between align-items-center">
        <Button variant="primary" className="me-3">Print Payslip</Button>
        <div>
          <PaginationButton
            totalPages={totalPages}
            currentPage={currentPage}
          ></PaginationButton>
        </div>
      </div>
    </>
  );
};

export default LedgerTable;
