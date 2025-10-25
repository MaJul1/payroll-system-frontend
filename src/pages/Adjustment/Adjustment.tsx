import { useState } from "react"
import AdjustmentBox from "../../components/Box/AdjustmentBox"
import ButtonComp from "../../components/Button"
import { Button, Form, Modal } from "react-bootstrap";
import type { AdjustmentType } from "../../types";

interface Props {
  type: AdjustmentType
}

interface AdjustmentItem {
  id: string;
  name: string;
  amount: number;
  percentage: number;
  type: AdjustmentType
}


const Adjustment = ({ type }: Props) => {
  const headingName = type === 'bonus' ? "Bonus" : "Deduction";

  const [showAddModal, setShowAddModal] = useState(false);
  const [adjustmentName, setAdjustmentName] = useState('');
  const [adjustmentAmount, setAdjustmentAmount] = useState('');
  const [adjustmentPercentage, setAdjustmentPercentage] = useState('');

  const handleShowBonusModal = () => { setShowAddModal(true) };
  const handleCloseBonusModal = () => { setShowAddModal(false) };

  const onClickSave = () => {
    console.log(adjustmentName);
    console.log(adjustmentAmount);
    console.log(adjustmentPercentage);

    setAdjustmentAmount('');
    setAdjustmentName('');
    setAdjustmentPercentage('');
    handleCloseBonusModal();
  }

  // sample data
  const bonus: AdjustmentItem[] = [
    { id: '1', name: 'Clothing', amount: 200, percentage: 0, type: 'bonus' },
    { id: '2', name: '13th Moth Pay', amount: 0, percentage: 100, type: 'bonus' },
    { id: '3', name: 'Gym', amount: 250, percentage: 0, type: 'bonus' },
    { id: '4', name: 'Clothing', amount: 200, percentage: 0, type: 'bonus' },
    { id: '5', name: 'Clothing', amount: 200, percentage: 0, type: 'bonus' },
  ];

  const deduction: AdjustmentItem[] = [
    { id: '1', name: "SSS", amount: 250, percentage: 0, type: 'deduction' },
    { id: '2', name: "Philhealth", amount: 250, percentage: 0, type: 'deduction' },
    { id: '3', name: "Pag-Ibig", amount: 250, percentage: 0, type: 'deduction' },
  ]

  const displayData = type === 'bonus' ? bonus : deduction;

  return (
    <>
      <h3>{headingName}</h3>
      <hr />
      <div className="d-flex mb-3">
        <ButtonComp name={'Add New ' + headingName} color="primary" onClick={handleShowBonusModal}></ButtonComp>
      </div>
      <div className="row row-cols-3">
        {displayData.map(item => (
          <div className="col mb-3" key={item.id}>
            <AdjustmentBox id={item.id}
              name={item.name}
              amount={item.amount}
              basePayPercentage={item.percentage}
              type={item.type}
            ></AdjustmentBox>
          </div>
        ))}
      </div>

      <Modal show={showAddModal} onHide={handleCloseBonusModal}>
        <Modal.Header closeButton>
          <Modal.Title>Add New {headingName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="AddBonusName">
              <Form.Label>{headingName} Name</Form.Label>
              <Form.Control type="text" placeholder="Input name here" value={adjustmentName} onChange={(e) => { setAdjustmentName(e.currentTarget.value) }} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="AddBonusAmount">
              <Form.Label>{headingName} Amount</Form.Label>
              <Form.Control type="number" placeholder="Input amount here" value={adjustmentAmount} onChange={(e) => { setAdjustmentAmount(e.currentTarget.value) }} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="AddBonusPercentage">
              <Form.Label>{headingName} Base Salary Percentage</Form.Label>
              <Form.Control type="number" placeholder="Input percentage here" value={adjustmentPercentage} onChange={(e) => { setAdjustmentPercentage(e.currentTarget.value) }} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseBonusModal}>
            Close
          </Button>
          <Button variant="primary" onClick={onClickSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Adjustment