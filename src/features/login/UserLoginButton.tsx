import { useState } from "react"
import LoadingButton from "../../components/LoadingButton"
import { requestLogin } from "../../services/authentication/requestLogin";
import { useNavigate } from "react-router";
import { useAlert } from "../../hook/useAlert";

interface Props {
  username: string;
  password: string;
}


const UserLoginButton = ({ username, password }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const {showAlert} = useAlert();
  const navigate = useNavigate();

  const handleOnClick = async () => {
    if (isLoading) return;

    if (username.length == 0 || password.length == 0) {
      showAlert('Empty username or password is not allowed.');
      return;
    }

    setIsLoading(true);
    const result = await requestLogin(username, password)

    if (result.isSuccessful == true) {
      navigate('/');
    }
    else {
      showAlert('Login Unsuccessful');
      setIsLoading(false);
    }
  }

  return (
    <>
      <LoadingButton isLoading={isLoading} onClick={handleOnClick}>LogIn</LoadingButton>
    </>
  )
}

export default UserLoginButton