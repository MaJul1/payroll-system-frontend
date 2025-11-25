import { useState } from "react";
import { Button, Form } from "react-bootstrap";

interface Props {
  onSave?: (e: string) => void;
  onCancel?: () => void;
  disable?: boolean;
}

const ChangePasswordForm = ({ onSave, onCancel, disable }: Props) => {
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");

  const handleSave = () => {
    if (newPassword.length === 0) {
      setError("Password is required.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password length should be at least 8 characters long.");
      return;
    }

    if (newPassword.length > 64) {
      setError(
        "Password length should not be greater than 64 characters long."
      );
      return;
    }

    if (onSave) onSave(newPassword);
  };

  const handleCancel = () => {
    setNewPassword("");
    setError("");
    if (onCancel) onCancel();
  };

  return (
    <>
      <Form.Group className="mb-3">
        <Form.Label>New Password</Form.Label>
        <Form.Control
          type="text"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          disabled={disable}
        ></Form.Control>
        <Form.Text className="text-danger">
          {!(error === "" || error === null) && error}
        </Form.Text>
      </Form.Group>
      <Button
        variant="primary"
        onClick={handleSave}
        disabled={disable}
        className="me-1"
      >
        Save
      </Button>
      <Button variant="secondary" onClick={handleCancel} disabled={disable}>
        Cancel
      </Button>
    </>
  );
};

export default ChangePasswordForm;
