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
              <th>Date</th>
              <th>Net Pay</th>
              <th>Bonus</th>
              <th>Deduction</th>
              <th>Gross Pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>0 Php</td>
              <td>20,000 Php Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>0 Php</td>
              <td>20,000 Php Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>0 Php</td>
              <td>20,000 Php Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>0 Php</td>
              <td>20,000 Php Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>0 Php</td>
              <td>20,000 Php Php</td>
            </tr>
            <tr>
              <td>em-001</td>
              <td>Mark Julius</td>
              <td>October 12 2025</td>
              <td>20,000 Php</td>
              <td>0 Php</td>
              <td>0 Php</td>
              <td>20,000 Php Php</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="d-flex justify-content-end align-items-center">
        <PaginationButton
          totalPages={totalPages}
          currentPage={currentPage}
        ></PaginationButton>
      </div>
    </>
  );
};

export default LedgerTable;
