import Box from './Box';

interface Props {
  name: string;
  amount: number;
  basePayPercentage: number;
  onClick?: () => void;
}

const AdjustmentBox = ({ name, amount, basePayPercentage, onClick }: Props) => {
  return (
    <>
      <Box onClick={onClick}>
        <h4>{name}</h4>
        <div><span className="fw-bold">Amount: </span>{amount} Php</div>
        <div><span className="fw-bold">Base Pay Percentage: </span>{basePayPercentage}%</div>
      </Box>
    </>
  )
}

export default AdjustmentBox