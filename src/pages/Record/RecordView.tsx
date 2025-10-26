import { useParams } from 'react-router-dom'

type Params = {
  id: string;
}

const RecordView = () => {
  const {id} = useParams<Params>();

  return (
    <>
      <h3>Record View</h3>
      <div>{id}</div>

    </>
  )
}

export default RecordView