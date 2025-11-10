import { useEffect, useState } from "react";
import { GetLedger } from "../../services/LedgerApi";
import Table from "../../components/Table";
import type { LedgerType } from "../../types/ledger/LedgerType";
import Pagination from "../../components/Pagination";
import { mapAndFormatToPeso } from "../../utility/CurrencyFormatHelper";
import Search from "../../components/Search";
import LedgerViewModal from "./LedgerViewModal";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";

interface Props {
  archived?: boolean;
}

const LedgerTable = ({ archived = false }: Props) => {
  const [pageNumber, setPageNumber] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [maximumPageNumber, setMaximumPageNumber] = useState(1);
  const [data, setData] = useState<LedgerType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setError] = useState(false);
  const [ledgetViewData, setLedgerViewData] = useState<LedgerType>(
    {} as LedgerType
  );
  const [showLedgerViewData, setShowLedgerViewData] = useState(false);

  const handlePageNumberChange = (e: number) => {
    setPageNumber(e);
  };

  const columns = [
    { key: "id", columnName: "ID" },
    { key: "employeeId", columnName: "Employee Id" },
    { key: "fullName", columnName: "Full Name" },
    { key: "grossPay", columnName: "Gross Pay" },
    { key: "netPay", columnName: "Net Pay" },
    { key: "creationDate", columnName: "Date Created" },
  ];

  const fetchApi = async () => {
    setIsLoading(true);
    setError(false);

    const result = await GetLedger({
      page: 1,
      search: searchText,
      archived: archived,
    });

    if (result.isSuccessful) {
      setData(result.value.record);
      setIsLoading(false);
      setMaximumPageNumber(result.value.maximumPage);
    } else {
      setError(true);
      console.log(result.error);
    }
  };

  const handleOnView = (e: LedgerType) => {
    setLedgerViewData(e);
    setShowLedgerViewData(true);
  };

  const handleViewLedgerModalTrigger = () => {
    fetchApi();
  };

  useEffect(() => {
    fetchApi();
  }, [pageNumber, searchText]);

  return (
    <>
      <LedgerViewModal
        data={ledgetViewData}
        onClose={() => setShowLedgerViewData(false)}
        show={showLedgerViewData}
        onTrigger={handleViewLedgerModalTrigger}
      ></LedgerViewModal>
      {isLoading && !isError && (
        <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
      )}
      {!isLoading && !isError && (
        <>
          <div className="d-flex">
            <Search
              placeholder="Search ID, employee ID, or name."
              searchIcon
              value={searchText}
              onSearch={setSearchText}
            ></Search>
          </div>
          <Table
            columns={columns}
            data={mapAndFormatToPeso(data, [
              "grossPay",
              "netPay",
              "additional",
              "deduction",
            ])}
            keyField={"id"}
            onRowClick={handleOnView}
          ></Table>
          <div className="d-flex justify-content-end mt-1">
            <Pagination
              pageNumber={pageNumber}
              maximumPageSize={maximumPageNumber}
              onChangeNumber={handlePageNumberChange}
            ></Pagination>
          </div>
        </>
      )}
      {isError && (
        <ErrorFetchingDataMessage></ErrorFetchingDataMessage>
      )}
    </>
  );
};

export default LedgerTable;
