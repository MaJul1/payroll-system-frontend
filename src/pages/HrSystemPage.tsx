import { useEffect, useState } from 'react'
import { useSidebar } from '../hook/useSidebar'
import { getAllEmployees } from '../services/integration/employee/getAllEmployee';
import { Table } from 'react-bootstrap';
import { defaultEmployee, type Employee } from '../services/integration/types/employees';
import LoadingFetchingDataMessage from '../components/LoadingFetchingDataMessage';
import ErrorFetchingDataMessage from '../components/ErrorFetchingDataMessage';
import { toPeso } from '../utility/currencyFormatHelper';
import HrSystemModal from '../features/hrSystem/HrSystemModal';

const HrSystemPage = () => {
  useSidebar('hrsystem');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [employee, setEmployee] = useState<Employee[]>([]);
  const [modalInEmployee, setModalInEmployee] = useState<Employee>(defaultEmployee);
  const [showModal, setShowModal] = useState(false);
  
  const fetchData = async () => {
    setIsLoading(true);

    const result = await getAllEmployees();

    if (result.isSuccessful)
    {
      setEmployee(result.value);
      setIsLoading(false);
    } else {
      setIsError(true);
    }
  }

  const handleRowClick = (e: Employee) => {
    setModalInEmployee(e);
    setShowModal(true);
  } ;

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <HrSystemModal show={showModal} value={modalInEmployee} onClose={() => setShowModal(false)}></HrSystemModal>
      <h3>Human Resource System Integration</h3>
      <hr />
      <h4>Employees</h4>
      {(isLoading && !isError) && <LoadingFetchingDataMessage></LoadingFetchingDataMessage>}
      {(!isLoading && !isError && <>
        <Table bordered hover>
        <thead>
          <tr>
            <th>Employee Id</th>
            <th>Employee Name</th>
            <th>Hourly Rate</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {employee.map(e => <tr key={e.id} onClick={() => handleRowClick(e)}>
            <td>{e.id}</td>
            <td>{e.firstName + " " + e.lastName}</td>
            <td>{toPeso(e.hourlyRate)}</td>
            <td>{e.status}</td>
          </tr>)}
        </tbody>
      </Table>
      </>)}
      {isError && <ErrorFetchingDataMessage></ErrorFetchingDataMessage>}

    </>
  )
}

export default HrSystemPage