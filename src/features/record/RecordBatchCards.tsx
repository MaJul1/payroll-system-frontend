import Search from "../../components/Search";
import Select from "../../components/Select";

const RecordBatchCards = () => {
  return (
    <>
      <div className="d-flex row">
        <div className="col-md-10 col-sm-8">
          <Search placeholder="Search name here"></Search>
        </div>
        <div className="col-md-2 col-sm-4">
          <Select defaultLabel="Select Year"></Select>
        </div>
      </div>
    </>
  );
};

export default RecordBatchCards;
