import { useNavigate } from "react-router-dom";
import ButtonComp from "../components/Button";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div className="text-center px-4">
        <h1 className="display-4 mb-3">404</h1>
        <p className="lead mb-4">Sorry, the page you are looking for was not found.</p>

        <div className="d-flex justify-content-center gap-2">
          <ButtonComp name="Go Home" color="primary" onClick={() => navigate('/')} />
          <ButtonComp name="Go Back" color="secondary" onClick={() => navigate(-1)} />
        </div>
      </div>
    </div>
  );
}

export default NotFound;