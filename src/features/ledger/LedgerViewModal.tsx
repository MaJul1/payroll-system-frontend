import { Button, Form, Modal, Table } from "react-bootstrap";
import type { Ledger } from "../../types/ledger/ledgerType";
import { useState } from "react";
import LoadingButton from "../../components/LoadingButton";
import { requestArchiveLedgerById } from "../../services/ledger/requestArchiveLedgerById";
import { requestUnarchiveLedgerById } from "../../services/ledger/requestUnarchiveLedgerById";
import { useAlert } from "../../hook/useAlert";
import { formatDateString } from "../../utility/toStringDateConverter";
import type { ImmutableAdjustments } from "../../types/adjustment/immutableAdjustments";
import { toPeso } from "../../utility/currencyFormatHelper";

interface Props {
  data: Ledger;
  show?: boolean;
  onClose?: () => void;
  onTrigger?: () => void;
}

const LedgerViewModal = ({ data, show, onClose, onTrigger }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { showAlert } = useAlert();

  const handleArchive = async () => {
    if (isLoading) return;
    if (!confirm("Are you sure you want to archive this ledger?")) return;

    setIsLoading(true);
    const result = await requestArchiveLedgerById(data.id);

    if (!result.isSuccessful) {
      showAlert("Unable to archive ledger.");
      return;
    }

    if (onTrigger) onTrigger();
    if (onClose) onClose();
    setIsLoading(false);
  };

  const handleUnarchive = async () => {
    if (isLoading) return;
    if (!confirm("Are you sure you want to unarchive this ledger?")) return;

    setIsLoading(true);
    const result = await requestUnarchiveLedgerById(data.id);

    if (!result.isSuccessful) {
      showAlert("Unable to unarchive ledger.");
      return;
    }

    if (onTrigger) onTrigger();
    if (onClose) onClose();
    setIsLoading(false);
  };

  let additionalAdjustments: ImmutableAdjustments[] =
    data.adjustments === undefined
      ? []
      : data.adjustments.filter((i) => i.type == "additional");
  let deductionAdjustments: ImmutableAdjustments[] =
    data.adjustments === undefined
      ? []
      : data.adjustments.filter((i) => i.type == "deduction");

  const handlePrintPayslip = () => {
    const addTotal = additionalAdjustments.reduce((s, a) => s + Number(a.amount || 0), 0);
    const dedTotal = deductionAdjustments.reduce((s, a) => s + Number(a.amount || 0), 0);
    const basePay = Number(data.basePay || 0);
    const grossPay = Number(data.grossPay ?? NaN);
    const netPay = Number(data.netPay ?? NaN);
    const safeGross = Number.isFinite(grossPay) ? grossPay : basePay + addTotal;
    const safeNet = Number.isFinite(netPay) ? netPay : safeGross - dedTotal;

    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>Payslip - ${data.fullName}</title>
    <style>
      :root { --border:#d1d5db; --muted:#6b7280; }
      @media print { .no-print { display: none !important; } }
      html, body { padding: 0; margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"; color: #111827; }
      body { background:#f3f4f6; }
      .pslip { max-width: 900px; margin: 24px auto; background: #fff; border: 1px solid var(--border); border-radius: 8px; padding: 24px; }
      .pslip-header { display:flex; justify-content:space-between; align-items:flex-start; padding-bottom:12px; border-bottom:1px solid var(--border); margin-bottom:16px; }
      .pslip-title { font-size: 20px; font-weight: 600; }
      .muted { color: var(--muted); }
      .grid { display:grid; grid-template-columns: 1fr; gap:12px; }
      @media (min-width: 768px) { .grid-2 { grid-template-columns: 1fr 1fr; } }
      .card { border:1px solid var(--border); border-radius:8px; }
      .card .hd { font-weight:600; padding:10px 12px; border-bottom:1px solid var(--border); background:#f9fafb; }
      .card .bd { padding:12px; }
      table { width:100%; border-collapse: collapse; }
      td, th { padding:8px 10px; border-bottom:1px solid var(--border); }
      tfoot th { border-top:2px solid var(--border); }
      .right { text-align:right; }
      .between { display:flex; justify-content:space-between; }
      .mt-8 { margin-top: 16px; }
      .actions { text-align:center; margin: 16px 0; }
      .btn { border:1px solid var(--border); background:#fff; padding:8px 12px; border-radius:6px; cursor:pointer; }
    </style>
  </head>
  <body onload="window.focus(); window.print()">
    <div class="pslip">
      <div class="pslip-header">
        <div>
          <div class="pslip-title">Payroll System — Payslip</div>
          <div class="muted">Generated: ${formatDateString(new Date())}</div>
        </div>
        <div class="right">
          <div class="muted">Pay Date</div>
          <div>${formatDateString(new Date(data.creationDate))}</div>
        </div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="bd">
            <div class="muted">Employee Name</div>
            <div><strong>${data.fullName}</strong></div>
            <div class="muted mt-8">Employee ID</div>
            <div>${data.employeeId}</div>
          </div>
        </div>
        <div class="card">
          <div class="bd">
            <div class="muted mt-8">Ledger ID</div>
            <div>${data.id}</div>
          </div>
        </div>
      </div>

      <div class="grid grid-2 mt-8">
        <div class="card">
          <div class="hd">Earnings</div>
          <div class="bd">
            <table>
              <tbody>
                <tr>
                  <td>Base Pay</td>
                  <td class="right">${toPeso(basePay)}</td>
                </tr>
                ${additionalAdjustments
                  .map((a) => `<tr><td>${a.name}</td><td class="right">${toPeso(a.amount)}</td></tr>`)
                  .join("")}
              </tbody>
              <tfoot>
                <tr>
                  <th>Total Additions</th>
                  <th class="right">${toPeso(addTotal)}</th>
                </tr>
                <tr>
                  <th>Gross Pay</th>
                  <th class="right">${toPeso(safeGross)}</th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="hd">Deductions</div>
          <div class="bd">
            <table>
              <tbody>
                ${deductionAdjustments
                  .map((a) => `<tr><td>${a.name}</td><td class="right">${toPeso(a.amount)}</td></tr>`)
                  .join("")}
              </tbody>
              <tfoot>
                <tr>
                  <th>Total Deductions</th>
                  <th class="right">${toPeso(dedTotal)}</th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div class="grid mt-8">
        <div class="card">
          <div class="bd between">
            <div><strong>Net Pay</strong></div>
            <div><strong>${toPeso(safeNet)}</strong></div>
          </div>
        </div>
        <div class="right muted" style="margin-top:8px;">This payslip is system-generated.</div>
      </div>
    </div>
    <div class="actions no-print">
      <button class="btn" onclick="window.close()">Close</button>
    </div>
  </body>
  </html>`;

    const w = window.open("about:blank", "_blank", "width=980,height=1080");
    if (!w) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    w.location.href = url;
  };

  return (
    <>
      <Modal show={show} onHide={onClose} size="xl">
        <Modal.Header>
          <h4 className="me-auto mb-none">Ledger Record</h4>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <Form.Group className="mb-3 col">
              <Form.Label>Ledger ID</Form.Label>
              <Form.Control value={data.id} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Employee ID</Form.Label>
              <Form.Control value={data.employeeId} disabled />
            </Form.Group>
          </div>
          <div className="row">
            <Form.Group className="mb-3 col">
              <Form.Label>Employee Name</Form.Label>
              <Form.Control value={data.fullName} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Pay Date</Form.Label>
              <Form.Control
                value={formatDateString(new Date(data.creationDate))}
                disabled
              />
            </Form.Group>
          </div>
          <Table className="mt-5" bordered>
            <tbody>
              <tr>
                <th>Base Pay</th>
                <th>{toPeso(data.basePay)}</th>
              </tr>
              <tr>
                <th colSpan={2} className="text-center">
                  Commisions and Bonuses
                </th>
              </tr>
              {additionalAdjustments.map((a, indx) => (
                <tr key={indx}>
                  <td>{a.name}</td>
                  <td>{toPeso(a.amount)}</td>
                </tr>
              ))}
              <tr>
                <th>Total Gross Pay</th>
                <th>{data.grossPay}</th>
              </tr>
              <tr>
                <th colSpan={2} className="text-center">
                  Deductions
                </th>
              </tr>
              {deductionAdjustments.map((a, indx) => (
                <tr key={indx}>
                  <td>{a.name}</td>
                  <td>{toPeso(a.amount)}</td>
                </tr>
              ))}
              <tr>
                <th>Total Net Pay</th>
                <th>{data.netPay}</th>
              </tr>
            </tbody>
          </Table>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handlePrintPayslip}>Print Payslip</Button>
          {data.isArchived && (
            <LoadingButton isLoading={isLoading} onClick={handleUnarchive}>
              Unarchive
            </LoadingButton>
          )}
          {!data.isArchived && (
            <LoadingButton isLoading={isLoading} onClick={handleArchive}>
              Archive
            </LoadingButton>
          )}
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default LedgerViewModal;
