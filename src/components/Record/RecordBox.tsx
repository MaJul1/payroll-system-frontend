import { useNavigate } from 'react-router-dom';
import Box from '../Box/Box';

interface Props {
  name: string;
  id: string;
  numberOfRecords: number;
  dateStart: string;
  dateEnd: string;
}


const RecordBox = ({ name, id, numberOfRecords, dateStart, dateEnd}: Props) => {
  const url = '/record/' + id;
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(url);
  }
  
  return (
    <>
      <Box onClick={handleClick}>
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
