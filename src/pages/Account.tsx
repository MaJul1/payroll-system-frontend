import { Button, Form, Modal } from "react-bootstrap"
import ButtonComp from "../components/Button"
import { useState } from "react"
import { useNavigate } from "react-router-dom";

const Account = () => {
  const [showChangeUsernameModal, setShowChangeUsernameModal] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const handleCloseChangeUsernameModal = () => setShowChangeUsernameModal(false);
  const handleShowChangeUsernameModal = () => setShowChangeUsernameModal(true);
  const handleSaveChangeUsename = () => {
    console.log(newUsername);
    setNewUsername('');
    handleCloseChangeUsernameModal();
  }

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const handleShowChangePasswordModal = () => setShowChangePasswordModal(true);
  const handleCloseChangePasswordModal = () => setShowChangePasswordModal(false);
  const handleSaveChangePassword = () => {
    console.log(currentPassword);
    console.log(newPassword);
    setNewPassword('');
    setCurrentPassword('');
    handleCloseChangePasswordModal();
  }
  
  const navigate = useNavigate();
  const handleLogOut = () => {
    navigate('/login');
  }



  return (
    <>
      <h3>Welcome MaJul</h3>
      <hr />
      <div className="mb-3">
        <ButtonComp name="Change Username" color="primary" onClick={handleShowChangeUsernameModal}></ButtonComp>
      </div>
      <div className="mb-3">
        <ButtonComp name="Change Password" color="primary" onClick={handleShowChangePasswordModal}></ButtonComp>
      </div>
      <div>
        <ButtonComp name="Logout" color="primary" onClick={handleLogOut}></ButtonComp>
      </div>

      <Modal show={showChangeUsernameModal} onHide={handleCloseChangeUsernameModal}>
        <Modal.Header closeButton>
          <Modal.Title>Change Username</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="newUsername">
            <Form.Label>New Username</Form.Label>
            <Form.Control type="text" placeholder="Input new username here" value={newUsername} onChange={(e) => { setNewUsername(e.currentTarget.value) }} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseChangeUsernameModal}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSaveChangeUsename}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showChangePasswordModal} onHide={handleCloseChangePasswordModal}>
        <Modal.Header>
          <Modal.Title>Change Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="currentPassword">
            <Form.Label>Current Password</Form.Label>
            <Form.Control type="password" placeholder="Input current password here" value={currentPassword} onChange={(e) => { setCurrentPassword(e.currentTarget.value) }} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="newPassword">
            <Form.Label>New Password</Form.Label>
            <Form.Control type="password" placeholder="Input new password here" value={newPassword} onChange={(e) => { setNewPassword(e.currentTarget.value) }} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseChangePasswordModal}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSaveChangePassword}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

    </>
  )
}

export default Account