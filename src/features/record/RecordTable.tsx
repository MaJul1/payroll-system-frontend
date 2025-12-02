import { Button } from "react-bootstrap";
import Search from "../../components/Search";
import Table, { type ColumnType } from "../../components/Table";
import { useEffect, useState } from "react";
import type { Record } from "../../types/record/record";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import Pagination from "../../components/Pagination";
import { fetchRecordsByRecordBatchId } from "../../services/record/fetchRecordsByBatchId";
import type { Adjustment } from "../../types/adjustment/adjustment";
import { fetchAllAdjustments } from "../../services/adjustment/fetchAllAdjustments";
import RecordModal from "./RecordModal";
interface Props {
  recordBatchId: string;
}

const RecordTable = ({ recordBatchId }: Props) => {
  const [recordsData, setRecordsData] = useState<Record[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [maximumPage, setMaximumPage] = useState(1);
  const [searchText, setSearchText] = useState("");

  const [adjustments, setAdjustments] = useState<Adjustment[]>();
  const [showAddRecordModal, setShowAddRecordModal] = useState(false);

  const [showEditRecordModal, setShowEditRecordModal] = useState(false);
  const [toEditRecord, setToEditRecord] = useState<Record>();
  const handleEditRecord = (e: Record) => {
    setToEditRecord(e);
    setShowEditRecordModal(true);
  };

  const columns: ColumnType[] = [
    { key: "id", label: "Id" },
    { key: "employeeId", label: "Employee Id" },
    { key: "fullName", label: "Full Name" },
    { key: "hoursGarnered", label: "Accumulated Hours" },
    { key: "overtime", label: "Overtime" },
    { key: "late", label: "Late" },
    { key: "hourlyRate", label: "Rate" },    
    { key: "holiday", label: "Holiday" },
  ];

  const fetchApi = async () => {
    setIsLoading(true);
    setIsError(false);

    const paramenter = {
      page: currentPage,
      search: searchText,
      batchId: recordBatchId,
    };

    const [fetchRecordsResult, fetchAdjustmentOptionsResult] =
      await Promise.all([
        fetchRecordsByRecordBatchId(paramenter),
        fetchAllAdjustments(),
      ]);

    if (
      fetchRecordsResult.isSuccessful &&
      fetchAdjustmentOptionsResult.isSuccessful
    ) {
      setRecordsData(fetchRecordsResult.value.record);
      setMaximumPage(fetchRecordsResult.value.maximumPage);
      setAdjustments(fetchAdjustmentOptionsResult.value);
      setIsLoading(false);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchApi();
  }, [currentPage, searchText]);

  return (
    <>
      {isLoading && !isError && (
        <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
      )}
      {!isLoading && !isError && (
        <>
          <RecordModal
            batchId={recordBatchId}
            show={showEditRecordModal}
            adjustments={adjustments}
            onClose={() => setShowEditRecordModal(false)}
            onSuccessfulSave={() => fetchApi()}
            toModifyRecord={toEditRecord}
          ></RecordModal>
          <RecordModal
            batchId={recordBatchId}
            show={showAddRecordModal}
            adjustments={adjustments}
            onClose={() => setShowAddRecordModal(false)}
            onSuccessfulSave={() => fetchApi()}
          ></RecordModal>
          <div className="d-flex">
            <div className="w-100 me-3">
              <Search
                value={searchText}
                onSearch={(e) => setSearchText(e)}
                placeholder="Search id, employee name, or employee id here."
              ></Search>
            </div>
            <div>
              <Button
                variant="primary"
                onClick={() => setShowAddRecordModal(true)}
              >
                Add
              </Button>
            </div>
          </div>
          <Table
            columns={columns}
            keyField="id"
            data={recordsData}
            onRowEdit={handleEditRecord}
          ></Table>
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
