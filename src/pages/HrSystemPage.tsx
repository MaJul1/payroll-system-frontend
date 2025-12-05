import { useEffect, useState } from 'react'
import { useSidebar } from '../hook/useSidebar'
import { getAllEmployees } from '../services/integration/employee/getAllEmployee';
import { Table } from 'react-bootstrap';
import { type Employee } from '../services/integration/types/employees';
import LoadingFetchingDataMessage from '../components/LoadingFetchingDataMessage';
import ErrorFetchingDataMessage from '../components/ErrorFetchingDataMessage';
import { toPeso } from '../utility/currencyFormatHelper';
import Search from '../components/Search';
import { useNavigate } from 'react-router';

const HrSystemPage = () => {
  useSidebar('hrsystem');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [employee, setEmployee] = useState<Employee[]>([]);
  const [search, setSearch] = useState('');

  const navigate = useNavigate();
  
  const fetchData = async () => {
    setIsLoading(true);

    const result = await getAllEmployees(search);

    if (result.isSuccessful)
    {
      setEmployee(result.value);
      setIsLoading(false);
    } else {
      setIsError(true);
    }
  }

  useEffect(() => {
    fetchData();
  }, [search]);

  return (
    <>
      <h3>Human Resource System Integration</h3>
      <hr />
      <h4>Employees</h4>
      {(isLoading && !isError) && <LoadingFetchingDataMessage></LoadingFetchingDataMessage>}
      {(!isLoading && !isError && <>
        <Search onSearch={(e) => setSearch(e)} placeholder='Search Id or Employee Name' value={search}></Search>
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
          {employee.length === 0 && <tr><td colSpan={4} className='text-center'>No record found.</td></tr>}
          {employee.map(e => <tr key={e.id} onClick={() => navigate(`/hr-system/${e.id}`)}>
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