import { Button } from "react-bootstrap";
import Search from "../../components/Search";
import Table, { type ColumnType } from "../../components/Table";
import { useEffect, useState } from "react";
import type { Record } from "../../types/record/record";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import Pagination from "../../components/Pagination";
import { fetchRecordsByRecordBatchId } from "../../services/record/fetchRecordByBatchId";
import type { Adjustment } from "../../types/adjustment/adjustment";
import { fetchAllAdjustments } from "../../services/adjustment/fetchAllAdjustments";
import RecordModal from "./RecordModal";
import { deleteRecordById } from "../../services/record/deleteRecordById";
import { useAlert } from "../../hook/useAlert";
interface Props {
  recordBatchId: string;
}

const RecordTable = ({ recordBatchId }: Props) => {
  const { showAlert } = useAlert();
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

  const handleDeleteRecord = async (e: Record) => {
    if (confirm("Are you sure you want to deleted this record?")) {
      setIsLoading(true);
      const result = await deleteRecordById(e.id);

      if (result.isSuccessful) {
        fetchApi();
      } else {
        setIsLoading(false);
        showAlert("Unable to delete record.");
      }
    }
  };

  const columns: ColumnType[] = [
    { key: "id", label: "Id" },
    { key: "employeeId", label: "Employee Id" },
    { key: "employeeFullName", label: "Full Name" },
    { key: "hoursGarnered", label: "Hours Garnered" },
    { key: "overtime", label: "Overtime" },
    { key: "late", label: "Late" },
    { key: "hourlyRate", label: "Hourly Rate" },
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
            onRowDelete={handleDeleteRecord}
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
