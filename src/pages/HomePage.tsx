import { useEffect, useState } from "react";
import { useSidebar } from "../hook/useSidebar";
import type { Ledger } from "../types/ledger/ledgerType";
import { GetLedger } from "../services/ledger/getAllLedger";
import { type Employee } from "../services/integration/types/employees";
import { getAllEmployees } from "../services/integration/employee/getAllEmployee";

const currency = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 2,
});

const initialLoading = {
  loading: true,
  error: "" as string,
};

const HomePage = () => {
  useSidebar("home");

  const [state, setState] = useState(initialLoading);
  const [ledgers, setLedgers] = useState<Ledger[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await GetLedger({ page: 1, archived: false });
        const emp = await getAllEmployees();
        if (!mounted) return; 
        if (res.isSuccessful && emp.isSuccessful) {
          const firstThree = (res.value.record ?? []).slice(0, 20);
          setLedgers(firstThree);
          setEmployees(emp.value);
          setState({ loading: false, error: "" });
        } else {
          setState({ loading: false, error: "Failed to load ledgers" });
        }
      } catch (e) {
        if (!mounted) return;
        setState({ loading: false, error: "Failed to load ledgers" });
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const totalLedgers = ledgers.length;
  const totalGross = ledgers.reduce((s, l) => s + l.grossPay, 0);
  const totalNet = ledgers.reduce((s, l) => s + l.netPay, 0);
  const totalDeductions = ledgers.reduce((s, l) => s + l.totalDeductions, 0);
  const avgBase = totalLedgers ? ledgers.reduce((s, l) => s + l.basePay, 0) / totalLedgers : 0;
  const totalNumberOfEmployee = employees.length;

  return (
    <div className="container py-4">
      <h3 className="mb-4">Welcome to Payroll Management System</h3>

      {state.loading && (
        <div className="d-flex align-items-center mb-3">
          <div className="spinner-border text-primary me-2" role="status" aria-hidden="true" />
          <span>Loading analytics...</span>
        </div>
      )}

      {state.error && (
        <div className="alert alert-danger" role="alert">
          {state.error}
        </div>
      )}

      <div className="row g-3">
        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card text-bg-primary h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <i className="bi bi-people fs-2 me-3" />
                <div>
                  <div className="fw-semibold">Total Ledgers</div>
                  <div className="fs-4">{totalLedgers}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card text-bg-success h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <i className="bi bi-currency-dollar fs-2 me-3" />
                <div>
                  <div className="fw-semibold">Total Gross Pay</div>
                  <div className="fs-4">{currency.format(totalGross)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card text-bg-info h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <i className="bi bi-graph-up fs-2 me-3" />
                <div>
                  <div className="fw-semibold">Total Net Pay</div>
                  <div className="fs-4">{currency.format(totalNet)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card text-bg-danger h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <i className="bi bi-dash-circle fs-2 me-3" />
                <div>
                  <div className="fw-semibold">Total Deductions</div>
                  <div className="fs-4">{currency.format(totalDeductions)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card text-bg-secondary h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <i className="bi bi-cash-coin fs-2 me-3" />
                <div>
                  <div className="fw-semibold">Average Base Pay</div>
                  <div className="fs-4">{currency.format(avgBase)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-4">
          <div className="card text-bg-dark h-100">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <i className="bi bi-people fs-2 me-3" />
                <div>
                  <div className="fw-semibold">Total Employees</div>
                  <div className="fs-6">
                    <div className="fs-4">{totalNumberOfEmployee}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-header">Recent Payroll Summary</div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-striped table-hover mb-0 align-middle">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th className="text-end">Base Pay</th>
                  <th className="text-end">Gross</th>
                  <th className="text-end">Additions</th>
                  <th className="text-end">Deductions</th>
                  <th className="text-end">Net</th>
                </tr>
              </thead>
              <tbody>
                {ledgers.map((l) => (
                  <tr key={l.id}>
                    <td>
                      <div className="fw-medium">{l.fullName}</div>
                      <div className="text-body-secondary small">{l.employeeId}</div>
                    </td>
                    <td className="text-end">{currency.format(l.basePay)}</td>
                    <td className="text-end">{currency.format(l.grossPay)}</td>
                    <td className="text-end">{currency.format(l.totalAdditions)}</td>
                    <td className="text-end">{currency.format(l.totalDeductions)}</td>
                    <td className="text-end fw-semibold">{currency.format(l.netPay)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
