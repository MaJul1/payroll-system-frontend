import AdjustmentBox from "../components/Box/AdjustmentBox"
import Button from "../components/Button"

const Bonus = () => {
  return (
    <>
      <h3>Bonus</h3>
      <hr />
      <div className="d-flex mb-3">
        <Button name="Add Bonus" color="primary"></Button>
      </div>
      <div className="row row-cols-3">
        <div className="col mb-3">
          <AdjustmentBox name="Clothing" amount={200} basePayPercentage={0}></AdjustmentBox>
        </div>
        <div className="col mb-3">
          <AdjustmentBox name="13th Month Pay" amount={0} basePayPercentage={100}></AdjustmentBox>
        </div>
        <div className="col mb-3">
          <AdjustmentBox name="Gym" amount={200} basePayPercentage={0}></AdjustmentBox>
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

export default Bonus