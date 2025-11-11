import { useEffect, useState } from "react";
import type { RecordBatch } from "../../types/record/recordBatch";
import { fetchRecordBatchById } from "../../services/record/fetchRecordBatchById";
import LoadingFetchingDataMessage from "../../components/LoadingFetchingDataMessage";
import ErrorFetchingDataMessage from "../../components/ErrorFetchingDataMessage";
import RecordBatchInfo from "./RecordBatchInfo";

interface Props {
  recordBatchId: string;
}

const RecordInfo = ({recordBatchId: id}: Props) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [recordBatch, setRecordBatch] = useState<RecordBatch>({} as RecordBatch);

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
    };
  }
  
  useEffect(() => {
    fecthApi();
  }, []);
  
  return (
    <>
    {(isLoading && !isError) && <LoadingFetchingDataMessage></LoadingFetchingDataMessage>}
    {(!isLoading && !isError) && <><RecordBatchInfo data={recordBatch}></RecordBatchInfo></>}
    {(isError) && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}
    </>
  )
}

export default RecordInfo