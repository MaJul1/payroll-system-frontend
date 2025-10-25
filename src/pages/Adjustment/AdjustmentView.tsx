import { useNavigate, useParams } from "react-router-dom";
import type { AdjustmentType } from "../../types";
import { Button, Form } from "react-bootstrap";
import { useState } from "react";

type Params = {
  id: string;
}

interface AdjustmentViewData {
  id: string;
  name: string;
  amount: number;
  percentage: number;
  type: AdjustmentType;
}

//sample data
const data: AdjustmentViewData = {
  id: '1',
  name: 'SSS',
  amount: 250,
  percentage: 0,
  type: 'deduction'
}

const AdjustmentView = () => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentData, setCurrentData]  = useState<AdjustmentViewData>(data);
  const navigate = useNavigate();
  const { id } = useParams<Params>();

  const handleEditButtonClick = () => {
    setIsEditMode(true);
  }

  const handleCancleButtonClick = () => {
    setIsEditMode(false);
    setCurrentData(data);
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setCurrentData({
      ...currentData,
      [name]: name === "adjusmentAmount" ? Number(value) : value,
      [name]: name === "adjusmentPercentage" ? Number(value) : value,
    })
  }

  const handleSave = () => {
    console.log(currentData);
    setIsEditMode(false);
  }

  const footerButton = isEditMode ?
    <>
      <Button variant="secondary" className="me-1" onClick={handleCancleButtonClick}>Cancel</Button>
      <Button variant="primary" onClick={handleSave}>Save</Button>
    </> :
    <>
      <Button variant="primary" onClick={handleEditButtonClick}>Edit</Button>
    </>

  if(!id)
  {
    navigate('/NotFound');
  }
  
  return (
    <>
      <h3>{data.name} {data.type.toUpperCase()}</h3>
      <hr className="mb-3"/>
      <Form.Group className="mb-3" controlId="adjustmentId">
        <Form.Label>ID</Form.Label>
        <Form.Control name="id" type="text" value={currentData.id} disabled></Form.Control>
      </Form.Group>
      <Form.Group className="mb-3" controlId="adjustmentName">
        <Form.Label>Name</Form.Label>
        <Form.Control name="name" type="text" value={currentData.name} disabled={!isEditMode} onChange={handleChange}></Form.Control>
      </Form.Group>
      <Form.Group className="mb-3" controlId="adjustmentAmount">
        <Form.Label>Amount</Form.Label>
        <Form.Control name="amount" type="number" value={currentData.amount} disabled={!isEditMode} onChange={handleChange}></Form.Control>
      </Form.Group>
      <Form.Group className="mb-3" controlId="adjustmentPercentage">
        <Form.Label>Base Salary Percentage</Form.Label>
        <Form.Control name="percentage" type="number" value={currentData.percentage} disabled={!isEditMode} onChange={handleChange}></Form.Control>
      </Form.Group>
      <div className="d-flex justify-content-end">
        {footerButton}
      </div>
    </>
  )
}

export default AdjustmentView