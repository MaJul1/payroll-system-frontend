import Table from "../components/Table";
import { useSidebarActive } from "../hook/useSidebarActive"

//samleData

const columns = [
  { key: 'id', columnName: 'ID' },
  { key: 'name', columnName: 'Name' },
  { key: 'email', columnName: 'Email' },
];

const data = [
  { id: 1, name: 'Mark', email: 'mark@example.com' },
  { id: 2, name: 'Jane', email: 'jane@example.com' },
];


const LedgerPage = () => {
  useSidebarActive('ledger');

  const handleOnClick = (e: any) => {
    console.log(e);
  }

  return (
    <Table data={data} columns={columns} keyField="id" onRowClick={handleOnClick} onRowDelete={handleOnClick}></Table>
  )
}

export default LedgerPage