import { useEffect, useState } from "react";
import type { RecordBatch } from "../../types/record/recordBatch";
import { fetchRecordBatchById } from "../../services/record/fetchRecordBatchById";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import RecordBatchInfo from "./RecordBatchInfo";
import { Button } from "react-bootstrap";
import EditRechordBatchModal from "./EditRechordBatchModal";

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
  const handleEditSuccessModal = (e: RecordBatch) => {
    setRecordBatch(e);
  };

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
          <RecordBatchInfo data={recordBatch}></RecordBatchInfo>
          <EditRechordBatchModal
            data={recordBatch}
            show={showEditModal}
            onSuccessfulSave={handleEditSuccessModal}
            onClose={() => setShowEditModal(false)}
          ></EditRechordBatchModal>
          <div className="d-flex mt-3 justify-content-end">
            <Button variant="primary" onClick={() => setShowEditModal(true)}>
              Edit Information
            </Button>
          </div>
        </>
      )}
      {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </>
  );
};

export default RecordInfo;
