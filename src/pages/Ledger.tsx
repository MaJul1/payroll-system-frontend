const Ledger = () => {
  return (
    <>
      <div className="h3">Payroll Ledger</div>
      <hr />
      <table className="table table-sm table-bordered">
        <thead>
          <tr>
            <th>Id</th>
            <th>Employee Id</th>
            <th>Salary</th>
            <th>Bonus</th>
            <th>Deduction</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>pd-001</td>
            <td>em-001</td>
            <td>20,000 Php</td>
            <td>0 Php</td>
            <td>0 Php</td>
            <td>pd-001</td>
          </tr>
        </tbody>
      </table>
    </>
  )
}

export default Ledger