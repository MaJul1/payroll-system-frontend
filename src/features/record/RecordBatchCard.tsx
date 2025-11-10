import { Card } from "react-bootstrap";
import type { RecordBatchType } from "../../types/record/RecordBatchType";

interface Props {
  data: RecordBatchType;
  onClick?: (e: any) => void;
}

const RecordBatchCard = ({data, onClick}: Props) => {
  return (
    <div onClick={onClick} className="border p-3 rounded">
        <div>{data.name}</div>
        <div className="mb-2 text-muted">{data.dateCreated}</div>
        <div>
          <div><span className="fw-bold">Status: </span>{data.status === 'processing' ? "Processing" : "Added"}</div>
          <div><span className="fw-bold">Record Count: </span>{data.recordCount}</div>
          <div><span className="fw-bold">Start Date: </span>{data.startDate}</div>
          <div><span className="fw-bold">End Date: </span>{data.endDate}</div>
        </div>
    </div>
  );
};

export default RecordBatchCard;
