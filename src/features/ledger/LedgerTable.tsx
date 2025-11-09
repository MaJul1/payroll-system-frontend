import { useEffect, useState } from "react"
import { ArchiveLedger, GetLedger } from "../../services/LedgerApi";
import Table from "../../components/Table";
import type { LedgerType } from "../../types/ledger/LedgerType";
import Pagination from "../../components/Pagination";
import { mapAndFormatToPeso } from "../../utility/CurrencyFormatHelper";
import Search from "../../components/Search";
import LedgerViewModal from "./LedgerViewModal";

interface Props {
  archived?: boolean;
}


const LedgerTable = ({archived = false}: Props) => {
  const [pageNumber, setPageNumber] = useState(1);
  const [searchText, setSearchText] = useState('');
  const [maximumPageNumber, setMaximumPageNumber] = useState(1);
  const [data, setData] = useState<LedgerType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [ledgetViewData, setLedgerViewData] = useState<LedgerType>({} as LedgerType);
  const [showLedgerViewData, setShowLedgerViewData] = useState(false);

  const handlePageNumberChange = (e: number) => {
    setPageNumber(e);
  }

  const columns = [
    { key: 'id', columnName: 'ID' },
    { key: 'employeeId', columnName: 'Employee Id' },
    { key: 'fullName', columnName: 'Full Name' },
    { key: 'grossPay', columnName: 'Gross Pay' },
    { key: 'netPay', columnName: 'Net Pay' },
    { key: 'creationDate', columnName: 'Date Created' }
  ];

  const fetchApi = async () => {
    setIsLoading(true);
    setError('');

    const result = await GetLedger({page: 1, search: searchText, archived: archived});

    if (result.isSuccessful) {
      setData(result.value.record);
      setIsLoading(false);
      setMaximumPageNumber(result.value.maximumPage);
    }
    else {
      setError(result.error || 'Unable to fetch, there is something wrong...');
    }
  }

  const handleOnArchive = async (e: LedgerType) => {
    if (!confirm('Are your sure you want to archive this ledger?')) return;

    setIsLoading(true);

    const result = await ArchiveLedger(e.id);

    if (!result.isSuccessful) {
      alert('Unable to archive ledger due to ' + result.error);
      setIsLoading(false);
      return;
    }

    fetchApi();
  }

  const handleOnView = (e: LedgerType) => {
    setLedgerViewData(e);
    setShowLedgerViewData(true);
  }

  useEffect(() => {
    fetchApi();
  }, [pageNumber, searchText]);

  return (
    <>
      <LedgerViewModal data={ledgetViewData} onClose={() => setShowLedgerViewData(false)} show={showLedgerViewData}></LedgerViewModal>
      {(isLoading && error.length == 0) && <div className="d-flex fw-bold justify-content-center">Loading...</div>}
      {(!isLoading && error.length == 0) &&
        <>
          <div className="d-flex">
            <Search placeholder="Search ID, Employee ID, or Name." searchIcon value={searchText} onSearch={setSearchText}></Search>
          </div>
          <Table columns={columns} data={mapAndFormatToPeso(data, ['grossPay', 'netPay', 'additional', 'deduction'])} keyField={"id"} onRowArchive={handleOnArchive} onRowView={handleOnView}></Table>
          <div className="d-flex justify-content-end mt-1">
            <Pagination pageNumber={pageNumber} maximumPageSize={maximumPageNumber} onChangeNumber={handlePageNumberChange}></Pagination>
          </div>
        </>}
      {error.length > 0 && <div className="d-flex bg-danger-subtle p-3 justify-content-center rounded">{error}</div>}
    </>
  )
}

export default LedgerTable