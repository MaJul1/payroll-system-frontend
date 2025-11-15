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
  
    const result = await fetchRecordsByRecordBatchId(recordBatchId);

    if (result.isSuccessful) {
      setData(result.value.record);
      setIsLoading(false);
    } else {
      setIsError(true);
    };
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {isLoading && !isError && (
        <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
      )}
      {!isLoading && !isError && (
        <>
          <div className="d-flex">
            <div className="w-100 me-3">
              <Search></Search>
            </div>
            <div>
              <Button variant="primary">Add</Button>
            </div>
          </div>
          <Table columns={columns} keyField="id" data={data}></Table>
          <div className="d-flex justify-content-end">
            <Pagination maximumPageSize={0} pageNumber={0}></Pagination>
          </div>
        </>
      )}
      {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </>
  );
};

export default RecordTable;
