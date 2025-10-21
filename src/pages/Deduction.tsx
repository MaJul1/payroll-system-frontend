import AdjustmentBox from "../components/Box/AdjustmentBox"
import Button from "../components/Button"

const Deduction = () => {
  return (
    <>
      <h3>Deductions</h3>
      <hr />
      <div className="d-flex mb-3">
        <Button name="Add Deduction" color="primary"></Button>
      </div>
      <div className="row row-cols-3">
        <div className="col mb-3">
          <AdjustmentBox name="SSS" amount={250} basePayPercentage={0}></AdjustmentBox>
        </div>
        <div className="col mb-3">
          <AdjustmentBox name="Philhealth" amount={250} basePayPercentage={0}></AdjustmentBox>
        </div>
        <div className="col mb-3">
          <AdjustmentBox name="Tax" amount={0} basePayPercentage={2}></AdjustmentBox>
        </div>
        <div className="col mb-3">
          <AdjustmentBox name="Clothing" amount={100} basePayPercentage={0}></AdjustmentBox>
        </div>
        <div className="col mb-3">
          <AdjustmentBox name="Clothing" amount={100} basePayPercentage={0}></AdjustmentBox>
        </div>
      </div>
    </>
  )
}

export default Deduction