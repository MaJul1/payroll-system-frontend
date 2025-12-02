import { Form } from "react-bootstrap";
import type { RecordBatch } from "../../types/record/recordBatch";
import { formatDateString } from "../../utility/toStringDateConverter";

interface Props {
  data: RecordBatch;
}

const RecordBatchInfo = ({ data }: Props) => {
  return (
    <>
      <div className="row">
        <div className="col-lg">
          <Form.Group className="mb-3" controlId="id">
            <Form.Label>Id</Form.Label>
            <Form.Control type="text" value={data.id} disabled />
          </Form.Group>
        </div>
        <div className="col-lg">
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Batch Name</Form.Label>
            <Form.Control type="text" value={data.name} disabled />
          </Form.Group>
        </div>
        <div className="col-lg">
          <Form.Group className="mb-3" controlId="count">
            <Form.Label>Count</Form.Label>
            <Form.Control type="text" value={data.recordCount} disabled />
          </Form.Group>
        </div>
      </div>
      <div className="row">
        <div className="col-lg">
          <Form.Group className="mb-3" controlId="startDate">
            <Form.Label>Start Date Cutoff</Form.Label>
            <Form.Control type="text" value={formatDateString(data.startDate)} disabled />
          </Form.Group>
        </div>
        <div className="col-lg">
          <Form.Group className="mb-3" controlId="endDate">
            <Form.Label>End Date Cutoff</Form.Label>
            <Form.Control type="text" value={formatDateString(data.endDate)} disabled />
          </Form.Group>
        </div>
        <div className="col-lg">
          <Form.Group className="mb-3" controlId="createdDate">
            <Form.Label>Date Created</Form.Label>
            <Form.Control type="text" value={formatDateString(data.dateCreated)} disabled />
          </Form.Group>
        </div>
      </div>
    </>
  );
};

export default RecordBatchInfo;
