import { Modal } from "react-bootstrap";
import ChangePasswordForm from "./ChangePasswordForm";
import { useState } from "react";
import { editPassword } from "../../services/auth/editPassword";
import { useAlert } from "../../hook/useAlert";

interface Props {
  show?: boolean;
  onClose?: () => void;
}

const ChangePasswordModal = ({ show, onClose }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { showAlert } = useAlert();

  const handleSave = async (e: string) => {
    if (isLoading) return;
    setIsLoading(true);

    const result = await editPassword(e);

    if (result.isSuccessful) {
      setIsLoading(false);
      if (onClose) onClose();
    } else {
      setIsLoading(false);
      showAlert("Unable to change password.");
    }
  };

  const handleClose = () => {
    if (onClose) onClose();
  };

  return (
    <>
      <Modal show={show}>
        <Modal.Header>
          <h4>Change Password</h4>
        </Modal.Header>
        <Modal.Body>
          <ChangePasswordForm
            onSave={handleSave}
            onCancel={handleClose}
            disable={isLoading}
          ></ChangePasswordForm>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default ChangePasswordModal;
