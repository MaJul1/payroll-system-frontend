import Box from './Box';

interface Props {
  name: string;
  id: string;
  numberOfRecords: number;
  dateStart: string;
  dateEnd: string;
  onClick?: () => void;
}


const RecordBox = ({ name, id, numberOfRecords, onClick, dateStart, dateEnd}: Props) => {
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
          <span className="fw-bold">Start Date: </span> {dateStart}
        </p>
        <p className="mb-0">
          <span className="fw-bold">End Date: </span> {dateEnd}
        </p>
      </Box>
    </>
  );
};

export default RecordBox;
