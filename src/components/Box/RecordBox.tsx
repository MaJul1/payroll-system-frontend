import Box from './Box';

interface Props {
  name: string;
  id: string;
  numberOfRecords: number;
  dateCreated: string;
  onClick?: () => void;
}


const RecordBox = ({ name, id, numberOfRecords, dateCreated, onClick }: Props) => {
  return (
    <>
      <Box onClick={onClick}>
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
      </Box>
    </>
  );
};

export default RecordBox;
