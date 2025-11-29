import { useEffect, useState } from "react";
import Search from "../../components/Search";
import Select from "../../components/Select";
import type { RecordBatch } from "../../types/record/recordBatch";
import { fetchAllRecordBatch } from "../../services/recordBatch/fetchAllRecordBatch";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import type { ColumnType } from "../../components/Table";
import Table from "../../components/Table";
import { generateYearOption } from "../../utility/yearOptionGenerator";
import Pagination from "../../components/Pagination";
import AddRecordBatchModal from "./AddRecordBatchModal";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router";
import type { SelectOption } from "../../components/type";

const RecordBatchTable = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [recordBatches, setRecordBatches] = useState<RecordBatch[]>([]);
  const [selectOptions, setSelectOptions] = useState<SelectOption[]>([]);
  const [maximumPage, setMaximumPage] = useState(1);

  const [searchText, setSearchText] = useState("");
  const [yearFilter, setYearFilter] = useState(0);
  const [page, setPage] = useState(1);

  const [showAddRecordBatchModal, setShowAddRecordBatchModal] = useState(false);
  const [recordBatchModalType, setRecordBatchModalType] = useState<
    "create" | "import"
  >("create");

  const handleSuccessCreate = () => {
    fetchApi();
  };

  const handleCreateBatchModalButtonClick = () => {
    setRecordBatchModalType("create");
    setShowAddRecordBatchModal(true);
  };

  const handleImportBatchModalButtonClick = () => {
    setRecordBatchModalType("import");
    setShowAddRecordBatchModal(true);
  };

  const columns: ColumnType[] = [
    { key: "id", label: "Id" },
    { key: "name", label: "Name" },
    { key: "recordCount", label: "Record Count" },
    { key: "status", label: "Status" },
    { key: "dateCreated", label: "Creation Date" },
  ];

  const fetchApi = async () => {
    setIsLoading(true);
    setIsError(false);

    const result = await fetchAllRecordBatch({
      year: yearFilter,
      search: searchText,
      page: page,
    });

    if (result.isSuccessful) {
      setRecordBatches(result.value.record);
      setSelectOptions(
        generateYearOption(result.value.earliestYear, result.value.oldestYear)
      );
      setMaximumPage(result.value.maximumPage);
      setIsLoading(false);
    } else {
      setIsError(true);
      console.error(result.error);
    }
  };

  const handleRowClick = (e: RecordBatch) => {
    navigate(`/record/${e.id}`);
  }

  useEffect(() => {
    fetchApi();
  }, [searchText, yearFilter, page]);

  return (
    <>
      <AddRecordBatchModal
        type={recordBatchModalType}
        show={showAddRecordBatchModal}
        onClose={() => setShowAddRecordBatchModal(false)}
        onSuccessfulSave={handleSuccessCreate}
      ></AddRecordBatchModal>
      {isLoading && !isError && (
        <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
      )}
      {!isLoading && !isError && (
        <>
          <div className="d-flex row">
            <div className="d-flex col-md-10 col-sm-7">
              <div>
                <div className="me-2 d-flex gap-2">
                  <Button onClick={handleCreateBatchModalButtonClick}>
                    Add
                  </Button>
                  <Button onClick={handleImportBatchModalButtonClick}>
                    Import
                  </Button>
                </div>
              </div>
              <Search
                placeholder="Search name here"
                onSearch={(e) => setSearchText(e)}
                value={searchText}
              ></Search>
            </div>
            <div className="col-md-2 col-sm-4">
              <Select
                defaultLabel="All Year"
                options={selectOptions}
                value={yearFilter.toString()}
                onChange={(e) => setYearFilter(Number.parseInt(e))}
              ></Select>
            </div>
          </div>
          <Table data={recordBatches} columns={columns} keyField="id" onRowClick={handleRowClick}></Table>
          <div className="d-flex justify-content-end">
            <Pagination
              pageNumber={page}
              maximumPageSize={maximumPage}
              onChangeNumber={(e) => setPage(e)}
            ></Pagination>
          </div>
        </>
      )}
      {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </>
  );
};

export default RecordBatchTable;
