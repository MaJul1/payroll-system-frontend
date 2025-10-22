import Box from "../components/Box/Box"

const Dashboard = () => {
  return (
    <>
      <div className="row row-cols-4">
        <div className="col">
          <Box>
            <h4>Total Records</h4>
            <h3>0</h3>
          </Box>
        </div>
        <div className="col">
          <Box>
            <h4>Total Ledgers</h4>
            <h3>0</h3>
          </Box>
        </div>
        <div className="col">
          <Box>
            <h4>Average Gross Pay</h4>
            <h3>0</h3>
          </Box>
        </div>
        <div className="col">
          <Box>
            <h4>Average Net Pay</h4>
            <h3>0</h3>
          </Box>
        </div>

      </div>
    </>
  )
}

export default Dashboard