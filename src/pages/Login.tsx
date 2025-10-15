import { useState } from "react";
import TextBox from "../components/TextBox";
import Button from "../components/Button";
import "./Login.css";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log(username);
    console.log(password);
  }

  return (
    <div className="login-form-container d-flex align-items-center justify-content-center">
      <form
        className="login-form border border-1 pt-5 pe-4 pb-5 ps-4 rounded-4 shadow bg-body"
        onSubmit={handleSubmit}
      >
        <h1>Sign In</h1>
        <div className="mt-3 mb-3">
          <TextBox
            label="Email"
            type="email"
            placeholder="Enter your email here."
            onChange={setUsername}
          ></TextBox>
        </div>
        <div className="mb-3">
          <TextBox
            label="Password"
            type="password"
            placeholder="Enter your password here."
            onChange={setPassword}
          ></TextBox>
        </div>
        <div className="d-flex">
          <div className="me-1">
            <Button name="Login" color="primary" type="submit"></Button>
          </div>
          <div>
            <Button name="Register" color="primary" type="button"></Button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
