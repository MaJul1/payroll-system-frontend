import Search from "../../components/Search";
import Table, { type ColumnType } from "../../components/Table";
import { useEffect, useState } from "react";
import type { Record } from "../../types/record/record";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import Pagination from "../../components/Pagination";
import type { Adjustment } from "../../types/adjustment/adjustment";
import { fetchAllAdjustments } from "../../services/adjustment/fetchAllAdjustments";
import RecordModal from "./RecordModal";
import { fetchAllRecords } from "../../services/record/fetchAllRecords";
import LoadingButton from "../../components/LoadingButton";
import { processAllRecords } from "../../services/record/processRecord";
import { useNavigate } from "react-router";
import { useAlert } from "../../hook/useAlert";
import { deleteRecordById } from "../../services/record/deleteRecordById";

const RecordTable = () => {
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

  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const { showAlert } = useAlert();

  const handleRowClick = (e: Record) => {
    setToEditRecord(e);
    setShowEditRecordModal(true);
  };

  const navigate = useNavigate();

  const handleClick = async () => {
    if (isButtonLoading) return;
    setIsButtonLoading(true);

    const result = await processAllRecords();

    if (result.isSuccessful) {
      setIsButtonLoading(false);
      navigate("/ledger");
    } else {
      setIsButtonLoading(false);
      showAlert("Unable to process records.");
    }
  };

  const handleDelete = async (e: Record) => {
    if (!confirm("Are you sure you want to delete this record?")) return;
    setIsLoading(true);

    const result = await deleteRecordById(e.id);

    if (result.isSuccessful) {
      fetchApi();
    } else {
      setIsLoading(false);
      showAlert('Unable to delete record');
    }
  }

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

    const parameter = {
      page: currentPage,
      search: searchText,
    };

    const [fetchRecordsResult, fetchAdjustmentOptionsResult] =
      await Promise.all([fetchAllRecords(parameter), fetchAllAdjustments()]);

    if (
      fetchRecordsResult.isSuccessful &&
      fetchAdjustmentOptionsResult.isSuccessful
    ) {
      setRecordsData(fetchRecordsResult.value.record);
      setMaximumPage(fetchRecordsResult.value.maximumPage);
      setAdjustments(fetchAdjustmentOptionsResult.value);
      setIsButtonDisabled(fetchRecordsResult.value.record.length == 0);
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
            show={showEditRecordModal}
            adjustments={adjustments}
            onClose={() => setShowEditRecordModal(false)}
            onSuccessfulSave={() => fetchApi()}
            toModifyRecord={toEditRecord}
          ></RecordModal>
          <RecordModal
            show={showAddRecordModal}
            adjustments={adjustments}
            onClose={() => setShowAddRecordModal(false)}
            onSuccessfulSave={() => fetchApi()}
          ></RecordModal>
          <div className="d-flex">
            <div className="w-75 me-auto">
              <Search
                value={searchText}
                onSearch={(e) => setSearchText(e)}
                placeholder="Search id, employee name, or employee id here."
              ></Search>
            </div>
            <div>
              <LoadingButton isLoading={isButtonLoading} variant="primary" onClick={handleClick} disable={isButtonDisabled}>
                Process and Add to Ledger
              </LoadingButton>
            </div>
          </div>
          <Table
            columns={columns}
            keyField="id"
            data={recordsData}
            onRowEdit={handleRowClick}
            onRowDelete={handleDelete}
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
