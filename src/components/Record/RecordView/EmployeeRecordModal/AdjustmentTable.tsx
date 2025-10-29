import { Button, Table } from "react-bootstrap"
import type { Adjustment } from "../../types"
import { useState } from "react";
import DeleteButtonIcon from "../../../ui/DeleteButtonIcon";

interface Props {
  data: Adjustment[];
  onDelete?: (id: string) => void;
}


const AdjustmentTable = (props: Props) => {
  const [data, showData] = useState(props.data);

  if(props.data.length == 0)
  {
    return (
      <div className="d-flex align-items-center justify-content-center">
        <p className="text-secondary">No data found.</p>
      </div>
    )
  }

  const handleDelete = (id: string) => {
    showData((prev) => prev.filter((item) => item.id !== id));
    if(props.onDelete) props.onDelete(id);
  }
  
  return (
    <>
      <Table bordered size="sm">
        <thead>
          <tr>
            <th>Name</th>
            <th>Fixed Amount</th>
            <th>Base Pay Percentage</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => (
            <tr>
              <td>{item.name}</td>
              <td>{item.amount}</td>
              <td>{item.basePayPercentage}</td>
              <td>
                <DeleteButtonIcon id={item.id} onClick={handleDelete}></DeleteButtonIcon>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  )
}

export default AdjustmentTable