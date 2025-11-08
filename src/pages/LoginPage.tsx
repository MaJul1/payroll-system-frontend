import { Alert, Card, Form, InputGroup } from 'react-bootstrap'
import UserLogin from '../features/login/UserLogin'
import { useState } from 'react'

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <>
      <div className='d-flex justify-content-center'>
        <Card className='shadow-sm mt-5 w-25'>
          <Card.Header>
            <div className='fw-bold fs-4'>Payroll System LogIn</div>
          </Card.Header>
          <Card.Body>
            <Form.Group>
              <Form.Label controlId='login-username'>Username</Form.Label>
              <InputGroup className="mb-3">
                <InputGroup.Text id="login-username">
                  <i className="bi bi-person"></i>
                </InputGroup.Text>
                <Form.Control
                  placeholder="Enter username"
                  aria-label="Username"
                  aria-describedby="login-username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </InputGroup>
            </Form.Group>
            <Form.Group>
              <Form.Label controlId='login-password'>Password</Form.Label>
              <InputGroup className="mb-3">
                <InputGroup.Text id="login-password">
                  <i className="bi bi-key"></i>
                </InputGroup.Text>
                <Form.Control
                  placeholder="Enter password"
                  aria-label="Username"
                  aria-describedby="login-password"
                  type='password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </InputGroup>
            </Form.Group>

            <div className='d-flex justify-content-end mt-4'>
              <UserLogin username={username} password={password}></UserLogin>
            </div>
          </Card.Body>
        </Card>
      </div>
    </>
  )
}

export default LoginPage