import { useParams } from "react-router";
import { useSidebar } from "../hook/useSidebar"
import Back from "../components/Back";
import RecordBatchManager from "../features/record/RecordBatchManager";


const RecordDetailPage = () => {
  useSidebar('record');
  const {id} = useParams<{id: string}>();
  const currentId = id ?? '';

  return (
    <>
    <div className="d-flex gap-3">
      <Back></Back>
      <h3>Record View Page</h3>
    </div>
    <hr />
      <RecordBatchManager recordBatchId={currentId}></RecordBatchManager>
    </>
  )
}

export default RecordDetailPage