import { useNavigate } from 'react-router-dom';
import type { AdjustmentType } from '../../types';
import Box from './Box';

interface Props {
  id: string;
  name: string;
  amount: number;
  basePayPercentage: number;
  type: AdjustmentType;
}

const AdjustmentBox = ({ id, name, amount, basePayPercentage, type}: Props) => {
  const navigate = useNavigate();
  const handleOnClick = () => {
    const url = "/" + type + "/" + id;
    navigate(url);
  }
  
  return (
    <>
      <Box onClick={handleOnClick}>
        <h4>{name}</h4>
        <div><span className="fw-bold">Amount: </span>{amount} Php</div>
        <div><span className="fw-bold">Base Pay Percentage: </span>{basePayPercentage}%</div>
      </Box>
    </>
  )
}

export default AdjustmentBox