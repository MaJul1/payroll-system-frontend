import { useEffect, useState } from "react";
import { type Adjustment } from "../../types/adjustment/adjustment";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import type { ColumnType } from "../../components/Table";
import Table from "../../components/Table";
import { fetchAllAdjustmentsWithOptions } from "../../services/adjustment/fetchAllAdjustmentWithOption";
import Search from "../../components/Search";
import Pagination from "../../components/Pagination";
import { Button } from "react-bootstrap";
import AdjustmentFormModal from "./AdjustmentFormModal";
import { deleteAdjustment } from "../../services/adjustment/deleteAdjustment";
import { useAlert } from "../../hook/useAlert";

const AdjustmentTable = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState<Adjustment[]>([]);

  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [maximumPage, setMaximumPage] = useState(1);

  const [toEditAdjustment, setToEditAdjustment] = useState<Adjustment>();
  const [showEditAdjustmentModal, setShowEditAdjustmentModal] = useState(false);

  const [showAddAdjustmentModal, setShowAddAdjustmentModal] = useState(false);

  const { showAlert } = useAlert();

  const Columns: ColumnType[] = [
    { key: "id", label: "Id" },
    { key: "name", label: "Name" },
    { key: "amount", label: "Amount" },
    { key: "percentageByBasePay", label: "Percentage" },
    { key: "type", label: "Type" },
  ];

  const handleEditClick = (e: Adjustment) => {
    setToEditAdjustment(e);
    setShowEditAdjustmentModal(true);
  };

  const handleDeleteClick = async (e: Adjustment) => {
    if (!confirm("Are you sure you want to delete this adjustment?")) return;

    setIsLoading(true);
    const result = await deleteAdjustment(e.id);

    if (result.isSuccessful) {
      fetchApi();
    } else {
      showAlert("Unable to delete adjsutment.");
      setIsLoading(false);
    }
  };

  const fetchApi = async () => {
    setIsLoading(true);
    setIsError(false);

    const result = await fetchAllAdjustmentsWithOptions({
      search: searchText,
      page: page,
    });

    if (result.isSuccessful) {
      setIsLoading(false);
      setData(result.value.result);
      setMaximumPage(result.value.maximumPage);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchApi();
  }, [searchText, page]);

  return (
    <>
      {isLoading && !isError && <LoadingFetchingDataMessage />}
      {!isLoading && !isError && (
        <>
          <AdjustmentFormModal
            show={showEditAdjustmentModal}
            onClose={() => setShowEditAdjustmentModal(false)}
            onSuccessfulSave={() => fetchApi()}
            existingData={toEditAdjustment}
          ></AdjustmentFormModal>
          <AdjustmentFormModal
            show={showAddAdjustmentModal}
            onClose={() => setShowAddAdjustmentModal(false)}
            onSuccessfulSave={() => fetchApi()}
          ></AdjustmentFormModal>
          <div className="d-flex gap-3">
            <Search
              placeholder="Search id or name here."
              value={searchText}
              onSearch={(e: string) => setSearchText(e)}
              searchIcon
            ></Search>
            <div>
              <Button onClick={() => setShowAddAdjustmentModal(true)}>
                Add
              </Button>
            </div>
          </div>
          <Table
            columns={Columns}
            data={data}
            keyField="id"
            onRowEdit={handleEditClick}
            onRowDelete={handleDeleteClick}
          ></Table>
          <div className="d-flex justify-content-end">
            <Pagination
              onChangeNumber={(e: number) => setPage(e)}
              pageNumber={page}
              maximumPageSize={maximumPage}
            ></Pagination>
          </div>
        </>
      )}
      {isError && <ErrorFetchingDataMessage />}
    </>
  );
};

export default AdjustmentTable;
