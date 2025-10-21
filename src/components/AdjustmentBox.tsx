import './AdjustmentBox.css'

interface Props {
  name: string;
  amount: number;
  basePayPercentage: number;
  onClick?: () => void;
}

const AdjustmentBox = ({name, amount, basePayPercentage, onClick}: Props) => {
  return (
    <>
        <div className="adjustmentBox border border-1 border-secondary rounded-3 p-3 bg-body-secondary" onClick={onClick}>
            <h3>{name}</h3>
            <div><span className="fw-bold">Amount: </span>{amount} Php</div>
            <div><span className="fw-bold">Base Pay Percentage: </span>{basePayPercentage}%</div>
        </div>
    </>
  )
}

export default AdjustmentBox