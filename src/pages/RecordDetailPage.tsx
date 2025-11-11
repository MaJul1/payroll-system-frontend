import { useParams } from "react-router";
import { useSidebar } from "../hook/useSidebar"
import Back from "../components/Back";


const RecordDetailPage = () => {
  useSidebar('record');
  const {id} = useParams<{id: string}>();

  return (
    <>
    <div className="d-flex gap-3">
      <Back></Back>
      <h3>Record View Page</h3>
    </div>
    <hr />
    </>
  )
}

export default RecordDetailPage