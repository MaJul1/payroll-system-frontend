import { useState } from "react"
import LoadingButton from "../../components/LoadingButton"
import { ExecuteLogin } from "../../services/LoginApi";

interface Props {
  username: string;
  password: string;
}


const UserLogin = ({username, password} : Props) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleOnClick = async () => {
    if (isLoading) return;

    if(username.length == 0 || password.length == 0) {
      alert('Empty username or password is not allowed');
      return;
    }

    setIsLoading(true);
    const result = await ExecuteLogin(username, password)

    if (result.isSuccessful == true) {
      //TODO: route to main page.
      alert('LogIn Successful');
      setIsLoading(false);
    }
    else {
      alert('LogIn Not Successful');
      setIsLoading(false);
    }
    
  }
  
  return (
    <>
      <LoadingButton isLoading={isLoading} onClick={handleOnClick}>LogIn</LoadingButton>
    </>
  )
}

export default UserLogin