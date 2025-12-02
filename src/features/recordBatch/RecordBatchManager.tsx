import { useEffect, useState } from "react";
import type { RecordBatch } from "../../types/record/recordBatch";
import { fetchRecodBatchById as fetchRecordBatchById } from "../../services/recordBatch/fetchRecordBatchById";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import RecordBatchInfo from "./RecordBatchInfo";
import { Button } from "react-bootstrap";
import RecordTable from "../record/RecordTable";
import LoadingButton from "../../components/LoadingButton";
import { importRecordBatchToLedger } from "../../services/recordBatch/importRecordBatchToLedger";
import { useNavigate } from "react-router";
import { useAlert } from "../../hook/useAlert";
import { deleteRecordBatch } from "../../services/recordBatch/deleteRecordBatch";

interface Props {
  recordBatchId: string;
}

const RecordInfo = ({ recordBatchId: id }: Props) => {
  const [recordBatch, setRecordBatch] = useState<RecordBatch>(
    {} as RecordBatch
  );
  const navigate = useNavigate();
  const [isLoadingImport, setIsLoadingImport] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const { showAlert } = useAlert();

  const fecthApi = async () => {
    setIsLoading(true);
    setIsError(false);

    const result = await fetchRecordBatchById(id);

    if (result.isSuccessful) {
      setRecordBatch(result.value);
      setIsLoading(false);
      return;
    } else {
      setIsError(true);
      throw console.error(result.error);
    }
  };

  const handleImportToLedgerClick = async () => {
    if (
      recordBatch.status !== 'processing' &&
      !confirm(
        "This batch is already added to ledger. Are you sure you want to add it again?"
      )
    )
      return;
    if (!confirm("Are you sure you want to add this records to ledger?"))
      return;
    setIsLoadingImport(true);

    const result = await importRecordBatchToLedger(recordBatch.id);

    if (result.isSuccessful) {
      navigate("/ledger");
    } else {
      setIsLoadingImport(false);
      showAlert("Unable to import records to leger.");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this record batch?")) return;

    setIsLoadingDelete(true);

    const result = await deleteRecordBatch(id);

    if (result.isSuccessful) {
      setIsLoadingDelete(false);
      navigate("/record");
    } else {
      setIsLoadingDelete(false);
      showAlert("Unable to delete record batch.");
    }
  };

  useEffect(() => {
    fecthApi();
  }, []);

  return (
    <>
      {isLoading && !isError && (
        <LoadingFetchingDataMessage></LoadingFetchingDataMessage>
      )}
      {!isLoading && !isError && (
        <>
          <h4>Record Batch Information</h4>
          <RecordBatchInfo data={recordBatch}></RecordBatchInfo>
          <div className="d-flex mt-3 justify-content-end gap-3">
            <LoadingButton
              isLoading={isLoadingImport}
              onClick={handleImportToLedgerClick}
            >
              Process and Add to Ledger
            </LoadingButton>
            <LoadingButton
              isLoading={isLoadingDelete}
              onClick={handleDelete}
              variant="danger">
                Delete this Record Batch
              </LoadingButton>
          </div>
          <hr />
          <h4>Records</h4>
          <div className="mt-3">
            <RecordTable recordBatchId={id}></RecordTable>
          </div>
        </>
      )}
      {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </>
  );
};

export default RecordInfo;
