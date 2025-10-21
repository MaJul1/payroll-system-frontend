import Button from "../components/Button"
import RecordBox from "../components/Box/RecordBox"

const Record = () => {
  return (
    <>
      <h3>Record</h3>
      <hr />
      <div className="d-flex mb-3">
        <div className="me-1">
          <Button name="Add Record" color="primary"></Button>
        </div>
        <div>
          <Button name="Import from HR" color="primary"></Button>
        </div>
      </div>
      <div className="row row-cols-3">
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
        <div className="col mb-3">
          <RecordBox id="1090" numberOfRecords={10} name="December Records" dateCreated="December 10, 2025"></RecordBox>
        </div>
      </div>    
    </>
  )
}

export default Record