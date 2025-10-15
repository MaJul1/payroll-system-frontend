import './Sidebar.css'

const Sidebar = () => {
  return (
    <>
        <div className="sidebar bg-body-tertiary p-3 ">
            <div className='d-flex align-items-center gap-3'>
                <div className='logo-holder p-1 bg-secondary rounded'></div>
                <p className='h4 m-0'>Payroll System</p>
            </div>
            <hr/>
        </div>
    </>
  )
}

export default Sidebar