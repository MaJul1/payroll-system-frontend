import { Button } from "react-bootstrap";
import Search from "../../components/Search";
import Table, { type ColumnType } from "../../components/Table";
import { useEffect, useState } from "react";
import type { Record } from "../../types/record/record";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import Pagination from "../../components/Pagination";
import { fetchRecordsByRecordBatchId } from "../../services/record/fetchRecordsByRecortBatchId";
interface Props {
  recordBatchId: string;
}

const RecordTable = ({ recordBatchId }: Props) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [maximumPage, setMaximumPage] = useState(1);

  const [searchText, setSearchText] = useState("");

  const [data, setData] = useState<Record[]>([]);

  const columns: ColumnType[] = [
    { key: "id", label: "Id" },
    { key: "employeeId", label: "Employee Id" },
    { key: "employeeFullName", label: "Full Name" },
    { key: "hoursGarnered", label: "Hours Garnered" },
    { key: "overtime", label: "Overtime" },
    { key: "late", label: "Late" },
    { key: "hourlyRate", label: "Hourly Rate" },
  ];

  const fetchData = async () => {
    setIsLoading(true);
    setIsError(false);

    const result = await fetchRecordsByRecordBatchId(recordBatchId);

    if (result.isSuccessful) {
      setData(result.value.record);
      setMaximumPage(result.value.maximumPage);
      setIsLoading(false);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, searchText]);

  return (
    <>
      {isLoading && !isError && (
        <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
      )}
      {!isLoading && !isError && (
        <>
          <div className="d-flex">
            <div className="w-100 me-3">
              <Search
                value={searchText}
                onSearch={(e) => setSearchText(e)}
                placeholder="Search id, employee name, or employee id here."
              ></Search>
            </div>
            <div>
              <Button variant="primary">Add</Button>
            </div>
          </div>
          <Table columns={columns} keyField="id" data={data}></Table>
          <div className="d-flex justify-content-end">
            <Pagination
              maximumPageSize={maximumPage}
              pageNumber={currentPage}
              onChangeNumber={(e) => setCurrentPage(e)}
            ></Pagination>
          </div>
        </>
      )}
      {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </>
  );
};

export default RecordTable;
