import { useNavigate } from "react-router"

const Back = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(-1);
  }

  return (
    <i className="bi bi-arrow-left fs-4" onClick={handleClick} style={{'cursor': 'pointer'}}></i>
  )
}

export default Back