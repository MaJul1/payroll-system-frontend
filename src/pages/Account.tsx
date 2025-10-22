import Button from "../components/Button"

const Account = () => {
  return (
    <>
      <h3>Welcome MaJul</h3>
      <hr/>
      <div className="mb-3">
        <Button name="Change Username" color="primary"></Button>
      </div>
      <div className="mb-3">
        <Button name="Change Password" color="primary"></Button>
      </div>
      <div>
        <Button name="Logout" color="primary"></Button>
      </div>
    </>
  )
}

export default Account