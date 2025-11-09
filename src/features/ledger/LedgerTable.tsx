import { useEffect, useState } from "react"
import { GetLedger } from "../../services/LedgerApi";
import Table from "../../components/Table";
import type { LedgerType } from "../../types/ledger/LedgerType";
import Pagination from "../../components/Pagination";
import { mapAndFormatToPeso } from "../../utility/CurrencyFormatHelper";

const LedgerTable = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [maximumPageNumber, setMaximumPageNumber] = useState(1);
  const [data, setData] = useState<LedgerType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const handlePageNumberChange = (e: number) => {
    setPageNumber(e);
  }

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
    console.log(e);
    fetchApi();
  }

  useEffect(() => {
    fetchApi();
  }, [pageNumber]);

  return (
    <>
      {(isLoading && error.length == 0) && <div className="d-flex fw-bold justify-content-center">Loading...</div>}
      {(!isLoading && error.length == 0) && <>
        <Table columns={columns} data={mapAndFormatToPeso(data, ['grossPay', 'netPay'])} keyField={"id"} onRowArchive={handleOnArchive}></Table>
        <div className="d-flex justify-content-end mt-1">
          <Pagination pageNumber={pageNumber} maximumPageSize={maximumPageNumber} onChangeNumber={handlePageNumberChange}></Pagination>
        </div>
      </>}
      {error.length > 0 && <div className="d-flex bg-danger-subtle p-3 justify-content-center rounded">{error}</div>}
    </>
  )
}

export default LedgerTable