import type { RecordBatch } from "../../types/record/recordBatch"

interface Props {
  data: RecordBatch;
}

const RecordBatchInfo = ({data} : Props) => {
  return (
    <>
      <div>{data.name}</div>
    </>
  )
}

export default RecordBatchInfo