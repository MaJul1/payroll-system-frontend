import { Spinner } from "react-bootstrap";

interface Props {
  show?: boolean;
}

const CenterLoading = ({show}: Props) => {
  const className = show ? 'position-absolute top-50 start-50 translate-middle' : 'd-none';
  
  return (
    <div className={className}>
      <Spinner animation="border" role="status">
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
}

export default CenterLoading