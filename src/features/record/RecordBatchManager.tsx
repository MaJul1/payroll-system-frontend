import { useEffect, useState } from "react";
import type { RecordBatch } from "../../types/record/recordBatch";
import { fetchRecordBatchById } from "../../services/record/fetchRecordBatchById";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import RecordBatchInfo from "./RecordBatchInfo";
import { Button } from "react-bootstrap";
import EditRechordBatchModal from "./EditRechordBatchModal";
import RecordTable from "./RecordTable";
import LoadingButton from "../../components/LoadingButton";

interface Props {
  recordBatchId: string;
}

const RecordInfo = ({ recordBatchId: id }: Props) => {
  const [recordBatch, setRecordBatch] = useState<RecordBatch>(
    {} as RecordBatch
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);

  const fecthApi = async () => {
    setIsLoading(true);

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
          <EditRechordBatchModal
            data={recordBatch}
            show={showEditModal}
            onSuccessfulSave={() => fecthApi()}
            onClose={() => setShowEditModal(false)}
          ></EditRechordBatchModal>
          <h4>Record Batch Information</h4>
          <RecordBatchInfo data={recordBatch}></RecordBatchInfo>
          <div className="d-flex mt-3 justify-content-end gap-3">
            <LoadingButton>Import to Ledger</LoadingButton>
            <Button variant="primary" onClick={() => setShowEditModal(true)}>
              Edit Information
            </Button>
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
