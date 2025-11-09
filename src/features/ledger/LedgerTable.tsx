import { useEffect, useState } from "react"
import { GetLedger } from "../../services/LedgerApi";
import Table from "../../components/Table";
import type { LedgerType } from "../../types/ledger/LedgerType";

const LedgerTable = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [maximumPageNumber, setMaximumPageNumber] = useState(1);
  const [data, setData] = useState<LedgerType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const columns = [
    { key: 'employeeId', columnName: 'Employee Id' },
    { key: 'fullName', columnName: 'Full Name' },
    { key: 'grossPay', columnName: 'Gross Pay' },
    { key: 'netPay', columnName: 'Net Pay' }
  ];

  const fetchApi = async () => {
    setIsLoading(true);
    setError('');

    const result = await GetLedger(pageNumber);

    if (result.isSuccessful) {
      setData(result.value.record);
      setIsLoading(false);
      setMaximumPageNumber(result.value.maximumPage);
    }
    else {
      setError(result.error || 'Unable to fetch, there is something wrong...');
    }
  }

  const handleOnArchive = (e: LedgerType) => {
    //TODO: archive funcitonality;
    fetchApi();
  }

  useEffect(() => {
    fetchApi();
  }, [pageNumber]);

  return (
    <>
      {(isLoading && error.length == 0) && <div className="d-flex fw-bold justify-content-center">Loading...</div>}
      {(!isLoading && error.length == 0) && <Table columns={columns} data={data} keyField={"id"} onRowArchive={handleOnArchive}></Table>}
      {error.length > 0 && <div className="d-flex bg-danger-subtle p-3 justify-content-center rounded">{error}</div>}
    </>
  )
}

export default LedgerTable