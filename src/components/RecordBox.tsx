import './RecordBox.css'

interface Props {
    name: string;
    id: string;
    numberOfRecords: number;
    dateCreated: string;
    onClick?: () => void;
}


const RecordBox = ({name, id, numberOfRecords, dateCreated, onClick}: Props) => {
  return (
    <>
      <div className="recordBox border border-1 border-secondary p-3 rounded-3 bg-body-secondary" onClick={onClick}>
        <h4>{name}</h4>
        <p className="mb-0">
          <span className="fw-bold">Id: </span> {id}
        </p>
        <p className="mb-0">
          <span className="fw-bold">Record No.:</span> {numberOfRecords}
        </p>
        <p className="mb-0">
          <span className="fw-bold">Date </span> {dateCreated}
        </p>
      </div>
    </>
  );
};

export default RecordBox;
