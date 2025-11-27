import { Button } from "react-bootstrap";
import { useSidebar } from "../hook/useSidebar";
import ChangePasswordModal from "../features/account/ChangePasswordModal";
import { useState } from "react";
import { requestLogout } from "../services/auth/requestLogout";
import { useNavigate } from "react-router";

const AccountPage = () => {
  useSidebar("account");

  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    requestLogout();
    navigate('/login');
  }
 
  return (
    <>
      <ChangePasswordModal show={show} onClose={() => setShow(false)}></ChangePasswordModal>
      <h3>Account</h3>
      <hr />
      <div className="d-flex flex-column gap-1 align-items-center">
          <Button variant="primary" className="w-25" onClick={() => setShow(true)}>Change Password</Button>
          <Button variant="danger" className="w-25" onClick={handleLogout}>Log Out</Button>
      </div>
    </>
  );
};

export default AccountPage;
