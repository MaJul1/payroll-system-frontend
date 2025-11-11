import { useEffect, useState } from "react";
import type { RecordBatch } from "../../types/record/recordBatch";

interface Props {
  recordBatchId: string;
}

const RecordInfo = ({recordBatchId: id}: Props) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [recordBatch, setRecordBatch] = useState<RecordBatch>();

  const fecthApi = async () => {
    setIsLoading(true);

    
  }
  
  useEffect(() => {

  }, [])
  
  return (
    <div>RecordInfo</div>
  )
}

export default RecordInfo